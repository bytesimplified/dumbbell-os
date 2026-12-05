package com.bytesimplified.dumbbellos;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.view.View;
import java.io.InputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import android.os.Bundle;
import android.os.Build;
import android.graphics.Color;
import android.graphics.Insets;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebResourceResponse;
import androidx.webkit.WebViewAssetLoader;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.util.Collections;

public class MainActivity extends Activity {
    private WebView webView;
    private FrameLayout root;
    private View fullscreen;
    private WebChromeClient.CustomViewCallback fullscreenCallback;
    private static final String LOCAL_ORIGIN = "https://appassets.androidplatform.net/";

    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(16,20,17));
        if (Build.VERSION.SDK_INT >= 35) {
            root.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(root);
        root.requestApplyInsets();
        webView = new WebView(this);
        root.addView(webView, new FrameLayout.LayoutParams(-1, -1));
        webView.setBackgroundColor(Color.rgb(16,20,17));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setBlockNetworkLoads(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        webView.setWebChromeClient(new WebChromeClient() {
            @Override public void onShowCustomView(View view, CustomViewCallback callback) {
                if (fullscreen != null) { callback.onCustomViewHidden(); return; }
                fullscreen = view;
                fullscreenCallback = callback;
                webView.setVisibility(View.GONE);
                root.addView(view, new FrameLayout.LayoutParams(-1, -1));
            }
            @Override public void onHideCustomView() { exitFullscreen(); }
        });
        final WebViewAssetLoader assets = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        webView.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if ("https".equals(url.getScheme()) && "appassets.androidplatform.net".equals(url.getHost())
                        && url.getPath() != null && url.getPath().startsWith("/assets/videos/")) {
                    return videoResponse(url.getLastPathSegment(), request.getRequestHeaders());
                }
                WebResourceResponse response = assets.shouldInterceptRequest(url);
                if (response != null) return response;
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                        Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (request.isForMainFrame() && request.hasGesture() && "https".equals(uri.getScheme())
                        && "ymove.app".equals(uri.getHost())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (android.content.ActivityNotFoundException ignored) {}
                }
                return true;
            }
        });
        // Preserve the stable origin used for app-local workout history.
        webView.loadUrl(LOCAL_ORIGIN + "assets/index.html");
    }


    private void exitFullscreen() {
        if (fullscreen == null) return;
        root.removeView(fullscreen);
        fullscreen = null;
        webView.setVisibility(View.VISIBLE);
        if (fullscreenCallback != null) fullscreenCallback.onCustomViewHidden();
        fullscreenCallback = null;
    }

    @Override public void onBackPressed() {
        if (fullscreen != null) exitFullscreen();
        else super.onBackPressed();
    }

    // A local HTTP-like range response allows MP4 seeking and looping without a network.
    private WebResourceResponse videoResponse(String filename, Map<String, String> requestHeaders) {
        if (filename == null || !filename.matches("[a-z0-9-]+\\.mp4")) {
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }
        try (InputStream in = getAssets().open("videos/" + filename);
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[16384];
            int n;
            while ((n = in.read(buffer)) != -1) out.write(buffer, 0, n);
            byte[] data = out.toByteArray();
            int start = 0, end = data.length - 1;
            String range = null;
            for (Map.Entry<String, String> header : requestHeaders.entrySet()) {
                if ("Range".equalsIgnoreCase(header.getKey())) range = header.getValue();
            }
            Map<String, String> headers = new HashMap<>();
            headers.put("Accept-Ranges", "bytes");
            boolean partial = range != null && range.startsWith("bytes=") && !range.contains(",");
            if (partial) {
                try {
                    String[] parts = range.substring(6).split("-", -1);
                    if (parts.length != 2) throw new NumberFormatException();
                    if (parts[0].isEmpty()) start = Math.max(0, data.length - Integer.parseInt(parts[1]));
                    else {
                        start = Integer.parseInt(parts[0]);
                        if (!parts[1].isEmpty()) end = Math.min(end, Integer.parseInt(parts[1]));
                    }
                    if (start < 0 || start > end || start >= data.length) throw new NumberFormatException();
                } catch (NumberFormatException ex) {
                    headers.put("Content-Range", "bytes */" + data.length);
                    return new WebResourceResponse("video/mp4", null, 416, "Range Not Satisfiable", headers, new ByteArrayInputStream(new byte[0]));
                }
                headers.put("Content-Range", "bytes " + start + "-" + end + "/" + data.length);
            }
            headers.put("Content-Length", String.valueOf(end - start + 1));
            return new WebResourceResponse("video/mp4", null, partial ? 206 : 200, partial ? "Partial Content" : "OK", headers, new ByteArrayInputStream(data, start, end - start + 1));
        } catch (IOException ex) {
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }
    }

    @Override protected void onPause() {
        if (webView != null) {
            webView.evaluateJavascript("var v=document.getElementById('demo'); if(v) v.pause(); if(typeof pauseTimer==='function') pauseTimer();", null);
            webView.onPause();
        }
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (webView != null) webView.onResume();
    }

    @Override protected void onDestroy() {
        if (webView != null) {
            android.view.ViewParent parent = webView.getParent();
            if (parent instanceof FrameLayout) ((FrameLayout) parent).removeView(webView);
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
