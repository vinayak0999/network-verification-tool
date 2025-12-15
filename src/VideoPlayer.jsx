import React from 'react';

const VideoPlayer = ({ src, title }) => {
    // Transformation Logic: Drive View Link -> Preview Embed
    const getEmbedUrl = (url) => {
        if (url.includes("drive.google.com")) {
            const idMatch = url.match(/\/d\/(.+?)\//);
            return idMatch ? `https://drive.google.com/file/d/${idMatch[1]}/preview` : url;
        }
        return url;
    };

    return (
        <div className="w-full h-full flex flex-col">
            {/* Video Title with Vibrant Background */}
            <div className="mb-4 p-4 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">{title}</h3>
                    <div className="px-4 py-2 bg-green-400 rounded-full text-gray-900 text-sm font-bold flex items-center gap-2 shadow-lg">
                        <div className="w-3 h-3 rounded-full bg-green-600 animate-pulse"></div>
                        LIVE
                    </div>
                </div>
            </div>

            {/* Video Player Container with Colorful Border */}
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900 to-purple-900 p-1 shadow-2xl">
                <div className="relative h-full rounded-xl overflow-hidden bg-black">
                    <iframe
                        src={getEmbedUrl(src)}
                        className="w-full h-full"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                        title={title}
                        style={{ border: 'none' }}
                    />
                </div>
            </div>

            {/* Colorful Status Bar */}
            <div className="mt-4 p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg text-white text-center font-semibold shadow-md">
                🎬 Google Drive Video Player
            </div>
        </div>
    );
};

export default VideoPlayer;
