/**
 * MovieBox (MVBox) Dynamic Engine Script for SkyTV / JGoRunner
 *
 * Host this file on GitHub:
 *   https://raw.githubusercontent.com/atanuroy22/jiotv_go_app/main/moviebox.js
 *
 * Point server.json to this URL:
 *   {
 *     "moviebox_code_url": "https://raw.githubusercontent.com/atanuroy22/jiotv_go_app/main/moviebox.js"
 *   }
 *
 * HOW TO UPDATE LATER WITHOUT REBUILDING THE APK:
 *   1. Edit this file on GitHub (or edit docs/moviebox.js and upload it to main/moviebox.js).
 *   2. Every function below has a commented-out example showing what you can change.
 *   3. In the app, tap Refresh in Movies (or clear Cache in Omni Menu) to pull changes right away.
 *   4. Built-in on-device network helpers (run on the user's phone/TV via OkHttp, NO Worker):
 *        nativeGet(url, headers)
 *        nativePost(url, body, headers)
 *        nativeHttp(url, { method, headers, body })
 */

/**
 * 1) CONFIG OVERRIDES (Domains, App Version, Secret, Anti-Bot Headers, Query Params)
 *    Change values here whenever MovieBox changes domains, secrets, or headers.
 */
function getMovieBoxConfig() {
    return {
        // Mobile BFF API settings
        baseUrl: "https://api.aoneroom.com",
        packageName: "com.community.mbox.in",
        versionName: "4.0.05.1217.03",
        versionCode: 50020142,
        gatewaySecret: "76iRl07s0xSN9jqmEWAt79EBJZulIQIsV64FZr2O",
        channel: "official",
        userAgent: "com.community.mbox.in/4.0.05.1217.03",

        // Web scraper / site URL
        siteUrl: "https://movieboxhd.net",

        // H5 domains tried in order for stream resolution
        h5Hosts: [
            "https://movibox.net",
            "https://h5.inmoviebox.com",
            "https://movieboxhd.net"
        ],

        // Optional H5 browser User-Agent override (uncomment to override)
        // h5UserAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",

        // H5 anti-bot headers (keep \u00a0 if MovieBox requires trailing non-breaking space)
        h5Headers: {
            "x-fetc-url": "h5sec\u00a0",
            "x-fetch-thief": "everyday\u00a0",
            "x-fetch-thief1": "everyday1\u00a0"
        },

        // Extra query params sent on H5 /subject/play
        h5PlayParams: {
            seep: "all",
            streamSignType: "1"
        },

        // Optional extra query params sent on H5 /detail (uncomment if needed)
        // h5DetailParams: {
        //     extraKey: "extraValue"
        // },

        // H5 API endpoints (change if MovieBox renames the paths)
        h5DetailPath: "/wefeed-h5api-bff/detail",
        h5PlayPath: "/wefeed-h5api-bff/subject/play"
    };
}

/**
 * 2) CUSTOM STREAM RESOLVER (Runs FIRST before built-in H5/BFF play resolution)
 *    Use this if MovieBox adds a brand-new multi-step API or new host flow.
 *    Returning null lets the built-in app logic run normally.
 *
 *    Built-in on-device HTTP helpers:
 *      var res = nativeGet(url, headers);
 *      var res = nativePost(url, body, headers);
 *      var res = nativeHttp(url, { method: "GET", headers: {...}, body: "..." });
 *      // res => { ok: true/false, status: 200, body: "...", headers: {...}, error: "..." }
 *
 *    Accepted return values:
 *      - null (use built-in resolver)
 *      - Plain URL string: "https://cdn.example.com/video.mp4"
 *      - Single stream object: { url, headers, format, resolutions, duration }
 *      - Array of stream objects: [{ url, headers, format, resolutions }, ...]
 */
function resolveCustomStream(subjectId, se, ep, title) {
    /*
    // Example: Call a new API directly from the user's phone/TV
    var resp = nativeGet(
        "https://movibox.net/wefeed-h5api-bff/subject/play?subjectId=" + subjectId + "&se=" + se + "&ep=" + ep + "&seep=all",
        {
            "Referer": "https://movibox.net/",
            "Origin": "https://movibox.net",
            "x-fetch-thief1": "everyday1\u00a0"
        }
    );
    if (!resp.ok) return null;

    var json = JSON.parse(resp.body);
    var streams = (json && json.data && json.data.streams) || [];
    if (!streams.length) return null;

    return streams.map(function (st) {
        return {
            url: st.url,
            format: st.format || "MP4",
            resolutions: String(st.resolutions || "1080"),
            headers: {
                "Referer": "https://movibox.net/",
                "Origin": "https://movibox.net",
                "Cookie": st.signCookie || ""
            }
        };
    });
    */
    return null;
}

/**
 * 3) CUSTOM H5 /detail REQUEST OVERRIDE
 *    ctx = { subjectId, host, timestampSec, h5Aid }
 *    Return { pathAndQuery, referer, headers } or null to use defaults.
 */
function buildH5DetailRequest(ctx) {
    /*
    return {
        pathAndQuery: "/wefeed-h5api-bff/detail?id=" + ctx.subjectId + "&type=/movie/detail&newParam=1",
        referer: ctx.host + "/movies/detail?id=" + ctx.subjectId,
        headers: {
            "x-extra-header": "value"
        }
    };
    */
    return null;
}

/**
 * 4) CUSTOM H5 /subject/play REQUEST OVERRIDE
 *    ctx = { subjectId, se, ep, detailPath, host, timestampSec, h5Aid }
 *    Return { pathAndQuery, referer, headers } or null to use defaults.
 */
function buildH5PlayRequest(ctx) {
    /*
    // Example: Fetch a fresh dynamic token via nativeGet() and attach it as a header
    // var tkResp = nativeGet(ctx.host + "/api/get-key");
    return {
        pathAndQuery: "/wefeed-h5api-bff/subject/play?subjectId=" + ctx.subjectId + "&se=" + ctx.se + "&ep=" + ctx.ep + "&seep=all&detailPath=" + encodeURIComponent(ctx.detailPath),
        referer: ctx.host + "/movies/" + ctx.detailPath + "?id=" + ctx.subjectId,
        headers: {
            "x-fetch-thief1": "everyday1\u00a0"
        }
    };
    */
    return null;
}

/**
 * 5) H5 PLAY RESPONSE TRANSFORMER (Decrypt / unwrap / rewrite H5 JSON response)
 *    Use this if MovieBox encrypts/scrambles or renames fields inside /subject/play response.
 */
function transformH5Play(rawJsonString, subjectId, se, ep, host) {
    /*
    var data = JSON.parse(rawJsonString);
    // Example: If MovieBox puts streams under data.encryptedPayload (Base64/JSON):
    // if (data && data.data && typeof data.data.encryptedPayload === "string") {
    //     var decoded = JSON.parse(atob(data.data.encryptedPayload));
    //     data.data.streams = decoded.streams;
    //     return JSON.stringify(data);
    // }
    return JSON.stringify(data);
    */
    return rawJsonString;
}

/**
 * 6) H5 X-Client-Token HEADER OVERRIDE
 *    Return "<timestamp>,<token>" or null to use the app's built-in H5 token generator.
 */
function buildH5ClientToken(timestampSec) {
    /*
    // Example: Return a custom client token string if MovieBox changes the formula
    // return timestampSec + ",custom_token_here";
    */
    return null;
}

/**
 * 7) MOBILE BFF REQUEST SIGNING OVERRIDE
 *    Returning null uses the app's built-in HmacMD5 signing with gatewaySecret.
 */
function signRequest(method, path, contentType, contentLength, timestamp, bodyMd5) {
    /*
    // Example: Return a custom X-Tr-Signature string if signing algorithm changes
    // return "custom_signature_string";
    */
    return null;
}

/**
 * 8) JSON RESPONSE TRANSFORMERS (Browse, Search, Filter Tabs, Episodes, Subtitles, Play-Info)
 *    Leave as passthrough unless MovieBox renames JSON keys or encrypts list payloads.
 */
function transformFilterItems(rawJsonString, tabId) {
    /*
    // var obj = JSON.parse(rawJsonString);
    // return JSON.stringify(obj);
    */
    return rawJsonString;
}

function transformPlayInfo(rawJsonString, subjectId) {
    /*
    // var obj = JSON.parse(rawJsonString);
    // return JSON.stringify(obj);
    */
    return rawJsonString;
}

function transformSubjectList(rawJsonString, page, tabId) {
    /*
    // var obj = JSON.parse(rawJsonString);
    // return JSON.stringify(obj);
    */
    return rawJsonString;
}

function transformSearchList(rawJsonString, keyword, page) {
    /*
    // var obj = JSON.parse(rawJsonString);
    // return JSON.stringify(obj);
    */
    return rawJsonString;
}

function transformEpisodes(rawJsonString, subjectId) {
    /*
    // var obj = JSON.parse(rawJsonString);
    // return JSON.stringify(obj);
    */
    return rawJsonString;
}

function transformCaptions(rawJsonString, subjectId, streamId) {
    /*
    // var obj = JSON.parse(rawJsonString);
    // return JSON.stringify(obj);
    */
    return rawJsonString;
}

function transformSuggest(rawJsonString, keyword) {
    /*
    // var obj = JSON.parse(rawJsonString);
    // return JSON.stringify(obj);
    */
    return rawJsonString;
}
