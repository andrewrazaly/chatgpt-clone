import React, { useState } from 'react';
import { ChevronDown, Check, Sparkles } from 'lucide-react';
import { useChatStore } from '../store/chatStore';
import { Button } from './ui/button';

const ModelSelector = () => {
    const { currentModel, models, setModel } = useChatStore();
    const [isOpen, setIsOpen] = useState(false);

    const activeModel = models.find(m => m.id === currentModel);

    return (
        <div className="relative">
            <Button
                variant="ghost"
                onClick={() => setIsOpen(!isOpen)}
                className="gap-2 text-lg font-semibold hover:bg-muted"
            >
                <span className="flex items-center gap-2">
                    {activeModel?.name}
                    <Sparkles size={14} className="text-muted-foreground" />
                </span>
                <ChevronDown size={16} className={`text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </Button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute top-full left-0 mt-2 w-64 bg-popover border rounded-md shadow-md z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-1">
                            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Select Model</div>
                            {models.map((model) => (
                                <Button
                                    key={model.id}
                                    variant="ghost"
                                    onClick={() => {
                                        setModel(model.id);
                                        setIsOpen(false);
                                    }}
                                    className="w-full justify-between px-2 py-2 h-auto"
                                >
                                    <div className="flex flex-col items-start gap-1">
                                        <span className="text-sm font-medium flex items-center gap-2">
                                            {model.name}
                                            {model.id === 'gpt5.1' && <Sparkles size={12} className="text-primary" />}
                                        </span>
                                        <span className="text-xs text-muted-foreground font-normal">Most capable model</span>
                                    </div>
                                    {currentModel === model.id && (
                                        <Check size={14} className="text-primary" />
                                    )}
                                </Button>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ModelSelector;
