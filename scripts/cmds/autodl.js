const axios = require("axios");

const baseApiUrl = async () => {
        const base = await axios.get("https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json");
        return base.data.mahmud69;
};

module.exports = {
        config: {
                name: "autodl",
                version: "7.7",
                author: "MahMUD",
                countDown: 0,
                role: 0,
                description: {
                        en: "Auto download video from Tiktok, Facebook, Instagram, YouTube, and more",
                        vi: "Tự động tải xuống video từ Tiktok, Facebook, Instagram, YouTube và nhiều hơn nữa"
                },
                category: "media",
                guide: {
                        en: '   {pn} <video_link>: Automatically download videos from TikTok, YouTube, Twitter/X, Facebook, Instagram, Tumblr, Threads, Spotify, SoundCloud, Snapchat, Reddit, Pinterest, LinkedIn, Kuaishou, Kwai, Douyin, Dailymotion, CapCut, Bluesky, Terabox, Likee, Apple Music, and SnackVideo'
                                + '\n   (Or use by replying to a message containing a link)'
                                + '\n   {pn} list: Show all supported platforms',
                        vi: '   {pn} <video_link>: Tự động tải video từ TikTok, YouTube, Twitter/X, Facebook, Instagram, Tumblr, Threads, Spotify, SoundCloud, Snapchat, Reddit, Pinterest, LinkedIn, Kuaishou, Kwai, Douyin, Dailymotion, CapCut, Bluesky, Terabox, Likee, Apple Music và SnackVideo'
                                + '\n   (Hoặc sử dụng bằng cách trả lời tin nhắn chứa liên kết)'
                                + '\n   {pn} list: Hiển thị tất cả nền tảng được hỗ trợ'
                }
        },

        langs: {
                en: {
                        defaultCaption: "Downloaded Video",
                        error: "× Failed to download video.\n•WhatsApp: 01836298139"
                },
                vi: {
                        defaultCaption: "Video Đã Tải Xuống",
                        error: "× Không thể tải xuống video.\n•WhatsApp: 01836298139"
                }
        },

        onStart: async function ({ api, event, args }) {
                if (args[0] && args[0].toLowerCase() === "list") return api.sendMessage((await axios.get(`${await baseApiUrl()}/api/download/list`)).data, event.threadID, event.messageID);
        },

        onChat: async function ({ api, event, getLang }) {
                const authorName = String.fromCharCode(77, 97, 104, 77, 85, 68);
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }
                
                let textInput = event.body ? event.body.trim() : "";

                try {
                        const exactUrlMatch = textInput.match(/^https?:\/\/[^\s]+$/i);
                        if (!exactUrlMatch) return; 

                        const mahmud = exactUrlMatch[0]; 

                        if (
                                mahmud.includes("tiktok.com") ||
                                mahmud.includes("youtube.com") || 
                                mahmud.includes("youtu.be") ||
                                mahmud.includes("twitter.com") || 
                                mahmud.includes("x.com") ||
                                mahmud.includes("facebook.com") || 
                                mahmud.includes("fb.com") ||
                                mahmud.includes("fb.watch") ||
                                mahmud.includes("instagram.com") ||
                                mahmud.includes("instagr.am") ||
                                mahmud.includes("tumblr.com") ||
                                mahmud.includes("threads.net") ||
                                mahmud.includes("threads.com") ||
                                mahmud.includes("spotify.com") ||
                                mahmud.includes("spotify.link") ||
                                mahmud.includes("soundcloud.com") ||
                                mahmud.includes("snapchat.com") ||
                                mahmud.includes("snap.com") ||
                                mahmud.includes("reddit.com") ||
                                mahmud.includes("redd.it") ||
                                mahmud.includes("pinterest.com") || 
                                mahmud.includes("pin.it") ||
                                mahmud.includes("linkedin.com") ||
                                mahmud.includes("lnkd.in") ||
                                mahmud.includes("kuaishou.com") || 
                                mahmud.includes("kwai.com") ||
                                mahmud.includes("douyin.com") ||
                                mahmud.includes("dailymotion.com") || 
                                mahmud.includes("dai.ly") ||
                                mahmud.includes("capcut.com") ||
                                mahmud.includes("capcut.net") ||
                                mahmud.includes("bsky.app") ||
                                mahmud.includes("bsky.social") ||
                                mahmud.includes("terabox.com") ||
                                mahmud.includes("likee.video") ||
                                mahmud.includes("music.apple.com") ||
                                mahmud.includes("snackvideo.com") ||
                                mahmud.includes("sck.io")
                        ) {
                             api.setMessageReaction("🐤", event.messageID, (err) => {}, true);

                                const response = await axios.get(`${await baseApiUrl()}/api/download?url=${encodeURIComponent(mahmud)}`);
                                if (!response.data || !response.data.result) throw new Error("Failed to video URL");

                                const videoUrl = response.data.result;                                             
                                const videoStream = await global.utils.getStreamFromURL(videoUrl, "video.mp4");

                                api.setMessageReaction("🪽", event.messageID, (err) => {}, true);
                                api.sendMessage(
                                        {
                                                body: response.data.cp || getLang("defaultCaption"),
                                                attachment: videoStream,
                                        },
                                        event.threadID,
                                        event.messageID
                                );
                        }
                } catch (e) {
                        api.setMessageReaction("❎", event.messageID, (err) => {}, true);
                }
        },
};
