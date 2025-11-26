import React from 'react';
import { ArrowLeft, Command, Sun, LogOut, CreditCard, Shield, AlertTriangle } from 'lucide-react';
import { useChatStore } from '../store/chatStore';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { Label } from './ui/label';

const ProfilePage = () => {
    const setView = useChatStore((state) => state.setView);

    return (
        <div className="flex-1 h-full bg-background p-8 overflow-y-auto text-foreground">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <Button
                    variant="ghost"
                    className="gap-2 pl-0 hover:bg-transparent hover:text-primary"
                    onClick={() => setView('chat')}
                >
                    <ArrowLeft size={20} />
                    Back to Chat
                </Button>
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon">
                        <Sun size={20} />
                    </Button>
                    <Button variant="ghost" className="gap-2">
                        Sign out
                    </Button>
                </div>
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Left Column - Profile Info */}
                <div className="md:col-span-4 space-y-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                        <Avatar className="h-32 w-32 border-4 border-muted">
                            <AvatarImage src="https://github.com/shadcn.png" />
                            <AvatarFallback>AT</AvatarFallback>
                        </Avatar>
                        <div>
                            <h1 className="text-2xl font-bold">Andrew</h1>
                            <p className="text-muted-foreground">andrewthorpe91@gmail.com</p>
                        </div>
                        <Badge variant="secondary" className="bg-pink-600 hover:bg-pink-700 text-white border-none px-4 py-1">
                            Pro Plan
                        </Badge>
                    </div>

                    <Card className="bg-[#1a1d21] border-border/10">
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <CardTitle className="text-sm font-medium">Message Usage</CardTitle>
                                <span className="text-xs text-muted-foreground">Resets 12/02/2025</span>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Standard</span>
                                    <span>6/1500</span>
                                </div>
                                <Progress value={0.4} className="h-2 bg-muted/20" />
                                <p className="text-xs text-muted-foreground">1494 messages remaining</p>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <div className="flex items-center gap-1">
                                        <span>Premium</span>
                                        <AlertTriangle size={12} className="text-muted-foreground" />
                                    </div>
                                    <span>37/100</span>
                                </div>
                                <Progress value={37} className="h-2 bg-muted/20 [&>div]:bg-pink-600" />
                                <p className="text-xs text-muted-foreground">63 messages remaining</p>
                            </div>

                            <Button className="w-full bg-[#350d36] hover:bg-[#350d36]/80 text-white border-none">
                                Buy more premium credits <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
                            </Button>

                            <p className="text-[10px] text-muted-foreground leading-relaxed">
                                ⓘ Each tool call (e.g. search grounding) used in a reply consumes an additional standard credit. Models may not always utilize enabled tools.
                            </p>
                        </CardContent>
                    </Card>

                    <div className="space-y-2">
                        <h3 className="font-semibold text-sm">Keyboard Shortcuts</h3>
                        <div className="flex justify-between items-center text-sm">
                            <span>Search</span>
                            <div className="flex gap-1">
                                <kbd className="bg-muted px-2 py-0.5 rounded text-xs">⌘</kbd>
                                <kbd className="bg-muted px-2 py-0.5 rounded text-xs">K</kbd>
                            </div>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span>New Chat</span>
                            <div className="flex gap-1">
                                <kbd className="bg-muted px-2 py-0.5 rounded text-xs">⌘</kbd>
                                <kbd className="bg-muted px-2 py-0.5 rounded text-xs">Shift</kbd>
                                <kbd className="bg-muted px-2 py-0.5 rounded text-xs">O</kbd>
                            </div>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span>Toggle Sidebar</span>
                            <div className="flex gap-1">
                                <kbd className="bg-muted px-2 py-0.5 rounded text-xs">⌘</kbd>
                                <kbd className="bg-muted px-2 py-0.5 rounded text-xs">B</kbd>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Settings & Details */}
                <div className="md:col-span-8 space-y-8">
                    <Tabs defaultValue="account" className="w-full">
                        <TabsList className="bg-muted/20 p-1">
                            <TabsTrigger value="account">Account</TabsTrigger>
                            <TabsTrigger value="customization">Customization</TabsTrigger>
                            <TabsTrigger value="history">History & Sync</TabsTrigger>
                            <TabsTrigger value="models">Models</TabsTrigger>
                            <TabsTrigger value="apikeys">API Keys</TabsTrigger>
                            <TabsTrigger value="attachments">Attachments</TabsTrigger>
                            <TabsTrigger value="contact">Contact Us</TabsTrigger>
                        </TabsList>

                        <TabsContent value="account" className="space-y-8 mt-6">

                            <section>
                                <h2 className="text-xl font-bold mb-4">Pro Plan Benefits</h2>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <Card className="bg-muted/10 border-border/10">
                                        <CardHeader>
                                            <CardTitle className="text-sm flex items-center gap-2">
                                                <span className="text-pink-500">🚀</span> Access to All Models
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-xs text-muted-foreground">
                                                Get access to our full suite of models including Claude, o3-mini-high, and more!
                                            </p>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-muted/10 border-border/10">
                                        <CardHeader>
                                            <CardTitle className="text-sm flex items-center gap-2">
                                                <span className="text-pink-500">✨</span> Generous Limits
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-xs text-muted-foreground">
                                                Receive 1500 standard credits per month, plus 100 premium credits* per month.
                                            </p>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-muted/10 border-border/10">
                                        <CardHeader>
                                            <CardTitle className="text-sm flex items-center gap-2">
                                                <span className="text-pink-500">🎧</span> Priority Support
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-xs text-muted-foreground">
                                                Get faster responses and dedicated assistance from the T3 team whenever you need help!
                                            </p>
                                        </CardContent>
                                    </Card>
                                </div>
                                <Button className="mt-4 bg-pink-600 hover:bg-pink-700 text-white w-full md:w-auto">
                                    Manage Subscription
                                </Button>
                                <p className="text-xs text-muted-foreground mt-4">
                                    * Premium credits are used for models marked with a gem icon in the model selector. This includes, among others, Claude Sonnet, GPT-5 (Reasoning), Grok 3/4, Image Generation models, and Gemini 2.5 Pro. Additional Premium credits can be purchased separately for $8 per 100. <span className="text-pink-500 underline cursor-pointer">See all premium models</span>
                                </p>
                            </section>

                            <section className="space-y-4">
                                <h2 className="text-xl font-bold">Billing Preferences</h2>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-medium">Email me receipts</h3>
                                        <p className="text-sm text-muted-foreground">Send receipts to your account email when a payment succeeds.</p>
                                    </div>
                                    <Switch />
                                </div>
                            </section>

                            <section className="space-y-4">
                                <h2 className="text-xl font-bold">Security Options</h2>
                                <div>
                                    <h3 className="font-medium mb-2">Devices</h3>
                                    <p className="text-sm text-muted-foreground mb-4">Manage and sign out from other devices that are currently logged in to your account.</p>
                                    <Button variant="outline">View Devices</Button>
                                </div>
                            </section>

                            <section className="space-y-4">
                                <h2 className="text-xl font-bold">Danger Zone</h2>
                                <p className="text-sm text-muted-foreground">Permanently delete your account and all associated data.</p>
                                <Button variant="destructive" className="bg-red-900/50 hover:bg-red-900 text-red-200 border border-red-900">
                                    Delete Account
                                </Button>
                            </section>

                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
