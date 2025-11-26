import { useRef, useEffect } from 'react';
import {
    AIChatInput,
    FileElement,
} from '@components/molecules/AIChatInput/AIChatInput';
import { ChatMessage } from '@components/atoms/ChatMessage/ChatMessage';
import { Attachment } from '@components/molecules/Attachment/Attachment';
import { AIAnswer } from '@components/molecules/AIAnswer/AIAnswer';
import { ChatItem } from '@components/templates/ChatLayout/ChatLayout.types';

export interface ChatViewProps {
    chatItems?: ChatItem[];
    isThinking: boolean;
    onSubmit: (params: {
        inputValue: string;
        attachedFiles: FileElement[];
    }) => void;
}

export const ChatView = ({
    chatItems,
    isThinking,
    onSubmit,
}: ChatViewProps) => {
    const scrollableContentRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (scrollableContentRef.current) {
            scrollableContentRef.current.scrollTop =
                scrollableContentRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [chatItems, isThinking]);

    return (
        <div className="flex max-h-[calc(100vh-60px)] flex-1 flex-col bg-[var(--color-neutral-white)]">
            {/* Fixed Header */}
            <div className="shrink-0 px-6 py-4">
                <h2 className="typo-h5_18_26 text-[var(--color-text-primary)]">
                    Nicole AI Assistant
                </h2>
            </div>

            {/* Scrollable Content */}
            <div
                className="scrollbar-hide mx-auto w-full max-w-[944px] flex-1 overflow-y-auto px-6 py-6"
                ref={scrollableContentRef}
            >
                <div className="flex flex-col gap-8">
                    {chatItems?.map((item) =>
                        item.isUser ? (
                            <div
                                className="ml-auto flex flex-col gap-4"
                                key={item.id}
                            >
                                {item.files.map((file) => (
                                    <div className="ml-auto" key={file.uuid}>
                                        <Attachment
                                            fileName={file.name}
                                            fileSize={file.size ?? undefined}
                                            fileUrl={file.url}
                                            onDelete={() =>
                                                console.log('delete file')
                                            }
                                            testId={`attachment-${file.uuid}`}
                                        />
                                    </div>
                                ))}
                                <ChatMessage>{item.message}</ChatMessage>
                            </div>
                        ) : (
                            <div className="mr-auto" key={item.id}>
                                <AIAnswer
                                    onCopy={() => console.log('copy')}
                                    onRefresh={() => console.log('refresh')}
                                    sourceText={item.sourceText}
                                    variant={'answered'}
                                >
                                    {item.message}
                                </AIAnswer>
                            </div>
                        ),
                    )}

                    {isThinking && (
                        <div className="mr-auto">
                            <AIAnswer variant={'thinking'} />
                        </div>
                    )}
                </div>
            </div>

            {/* Fixed Input */}
            <div className="mx-auto max-w-[944px] shrink-0 px-6 py-4">
                <AIChatInput onSubmit={onSubmit} />
            </div>
        </div>
    );
};

ChatView.displayName = 'ChatView';
