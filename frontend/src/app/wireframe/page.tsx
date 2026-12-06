"use client";

import React from "react";
import { WireframeBox, WireframeImage, WireframeButton, WireframeText } from "@/components/Wireframe/WireframeComponents";

export default function WireframePage() {
    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-mono text-black">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* HEADER */}
                <WireframeBox className="flex items-center justify-between">
                    <div className="text-2xl font-black italic">SocketRTC</div>
                    <div className="hidden md:flex gap-8 font-bold uppercase">
                        <span>Home</span>
                        <span>Friends</span>
                        <span>Learn</span>
                        <span>Contact</span>
                    </div>
                    <div className="flex gap-4">
                        <div className="border-[3px] border-black px-4 py-1">SEARCH</div>
                        <div className="w-10 h-10 border-[3px] border-black bg-gray-200" />
                    </div>
                </WireframeBox>

                {/* HERO SECTION */}
                <WireframeBox className="grid md:grid-cols-2 gap-8 py-12">
                    <div className="space-y-6">
                        <h1 className="text-5xl font-black leading-tight uppercase">
                            Master Any Language Through Live Interaction
                        </h1>
                        <p className="text-xl font-bold opacity-60">
                            Join thousands of learners in real-time language exchange rooms.
                        </p>
                        <WireframeText lines={3} className="max-w-md" />
                        <div className="pt-4">
                            <WireframeButton className="text-xl">Start Learning Now</WireframeButton>
                        </div>
                    </div>
                    <WireframeImage className="h-[300px]" />
                </WireframeBox>

                {/* SEARCH BAR (Full Width) */}
                <WireframeBox className="text-center bg-gray-200">
                    <div className="text-2xl font-black">SEARCH PARTNERS</div>
                </WireframeBox>

                {/* YOUR FRIENDS SECTION */}
                <div className="space-y-4">
                    <h2 className="text-3xl font-black uppercase">Your Friends</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <WireframeBox key={i} className="text-center space-y-3">
                                <WireframeImage className="!min-h-[100px] h-[100px] w-[100px] mx-auto rounded-full" />
                                <div className="font-black text-lg">FRIEND #{i}</div>
                                <div className="h-2 w-1/2 bg-black/10 mx-auto" />
                            </WireframeBox>
                        ))}
                    </div>
                </div>

                {/* MEET NEW LEARNERS SECTION */}
                <div className="space-y-4">
                    <h2 className="text-3xl font-black uppercase">Meet New Learners</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {[1, 2].map((i) => (
                            <WireframeBox key={i} className="flex gap-6 items-start">
                                <WireframeImage className="min-w-[120px] h-[120px]" />
                                <div className="flex-1 space-y-4">
                                    <div className="flex justify-between items-center">
                                        <div className="text-xl font-black">LEARNER NAME</div>
                                        <div className="border-[2px] border-black px-2 text-xs">ONLINE</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="bg-black text-white px-2 py-0.5 text-xs">NATIVE: EN</div>
                                        <div className="border-[2px] border-black px-2 py-0.5 text-xs">LEARNING: ES</div>
                                    </div>
                                    <WireframeText lines={2} />
                                    <WireframeButton className="w-full btn-sm">Connect</WireframeButton>
                                </div>
                            </WireframeBox>
                        ))}
                    </div>
                </div>

                {/* FOOTER */}
                <WireframeBox className="bg-black text-white flex flex-col md:flex-row justify-between items-center gap-4 text-center">
                    <div className="font-black">© 2026 SocketRTC</div>
                    <div className="flex gap-6 text-sm underline decoration-white underline-offset-4">
                        <span>ABOUT US</span>
                        <span>PRIVACY POLICY</span>
                        <span>SUPPORT</span>
                    </div>
                    <div className="flex gap-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-8 h-8 border-2 border-white rounded-full" />
                        ))}
                    </div>
                </WireframeBox>

            </div>
        </div>
    );
}
