import React, { useState, useEffect } from 'react';
import { useChatStore } from '../store/chatStore';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "./ui/dialog"
import { Button } from "./ui/button"
import { Input } from "./ui/input"

const SettingsModal = ({ isOpen, onClose }) => {
    const { apiKey, setApiKey } = useChatStore();
    const [keyInput, setKeyInput] = useState('');

    useEffect(() => {
        if (isOpen) {
            setKeyInput(apiKey || '');
        }
    }, [isOpen, apiKey]);

    const handleSave = () => {
        setApiKey(keyInput);
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Settings</DialogTitle>
                    <DialogDescription>
                        Manage your API keys and preferences.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <label htmlFor="apiKey" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            OpenAI API Key
                        </label>
                        <Input
                            id="apiKey"
                            type="password"
                            value={keyInput}
                            onChange={(e) => setKeyInput(e.target.value)}
                            placeholder="sk-..."
                        />
                        <p className="text-sm text-muted-foreground">
                            Your key is stored locally in your browser.
                        </p>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSave}>Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default SettingsModal;
