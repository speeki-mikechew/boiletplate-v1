import { cn } from '@assets/lib/utils';
import { TextButton } from '@components/molecules/TextButton/TextButton';
import { MenuItem } from '@components/molecules/MenuItem/MenuItem';
import { AddIcon } from '@assets/icons/AddIcon';
import { MenuChatItem } from '@components/templates/ChatLayout/ChatLayout.types';
import collapseIconSvg from '@assets/images/dashboard/collapse-icon.svg';

export interface ChatSidebarProps {
    activeChatId?: string;
    chats: MenuChatItem[];
    isOpen: boolean;
    onChatDelete: (chat: MenuChatItem) => void;
    onChatRename: (chat: MenuChatItem) => void;
    onChatSelect: (chatId?: string) => void;
    onToggle: () => void;
}

export const ChatSidebar = ({
    activeChatId,
    chats,
    isOpen,
    onChatDelete,
    onChatRename,
    onChatSelect,
    onToggle,
}: ChatSidebarProps) => {
    return (
        <div
            className={cn(
                'flex max-h-[calc(100vh-60px)] flex-col overflow-x-hidden bg-[var(--color-tertiary-background)] transition-[width] duration-300 ease-in-out',
                isOpen ? 'w-[256px]' : 'w-[72px]',
            )}
        >
            {/* Sidebar buttons */}
            <div className="sticky top-0 z-10 mb-8 flex shrink-0 flex-col gap-6 bg-[var(--color-tertiary-background)] py-4 pr-6 pl-4">
                <button
                    className={'ml-auto cursor-pointer'}
                    onClick={onToggle}
                    type="button"
                >
                    <img
                        alt={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                        className={cn(
                            'size-6 transition-transform duration-300',
                            !isOpen && 'rotate-180',
                        )}
                        src={collapseIconSvg}
                    />
                </button>

                <div
                    className={cn(
                        'w-[192px] pl-1 transition-opacity duration-300',
                        isOpen
                            ? 'opacity-100'
                            : 'pointer-events-none opacity-0',
                    )}
                >
                    <TextButton
                        icon={<AddIcon size={24} />}
                        iconPosition="left"
                        onClick={() => onChatSelect()}
                        state="default"
                    >
                        Add new chat
                    </TextButton>
                </div>
            </div>

            {/* Recent Chats List */}
            <div
                className={cn(
                    'flex-1 space-y-1 overflow-x-hidden overflow-y-auto px-4 pb-4 transition-opacity duration-300 [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-thumb]:rounded-[16px] [&::-webkit-scrollbar-thumb]:bg-[var(--color-neutral-scroll-indicator)] [&::-webkit-scrollbar-track]:bg-transparent',
                    isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
                )}
            >
                <p className="text-p_12_18 w-30 p-2 font-bold text-[var(--color-text-assistive)] uppercase">
                    Recent chats
                </p>
                {chats.map(({ id, name }) => (
                    <div className="w-[224px]" key={id}>
                        <MenuItem
                            active={activeChatId === id}
                            onClick={() => onChatSelect(id)}
                            onDelete={() =>
                                onChatDelete({
                                    id,
                                    name,
                                })
                            }
                            onRename={() => onChatRename({ id, name })}
                        >
                            {name}
                        </MenuItem>
                    </div>
                ))}
            </div>
        </div>
    );
};

ChatSidebar.displayName = 'ChatSidebar';
