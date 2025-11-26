import { ReactNode, useState, useRef, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@assets/lib/utils';
import { ThreeDotsIcon } from '@assets/icons/ThreeDotsIcon';
import { DropdownMenu } from '@components/molecules/DropdownMenu/DropdownMenu';
import { useEventListener, useOnClickOutside } from '@speeki/react-hooks';

export interface MenuItemProps {
    active: boolean;
    children: ReactNode;
    className?: string;
    onDelete: () => void;
    onRename: () => void;
    onClick: () => void;
}

export const MenuItem = ({
    active = false,
    children,
    className,
    onClick,
    onDelete,
    onRename,
}: MenuItemProps) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [dropdownPosition, setDropdownPosition] = useState({
        left: 0,
        top: 0,
    });

    const dropdownRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useOnClickOutside(dropdownRef, (event) => {
        if (isDropdownOpen) {
            if (buttonRef.current?.contains(event.target as Node)) {
                return;
            }
            setIsDropdownOpen(false);
            setIsHovered(false);
        }
    });

    const handleKeyDown = useCallback(
        (event: KeyboardEvent) => {
            if (event.key === 'Escape' && isDropdownOpen) {
                setIsDropdownOpen(false);
                setIsHovered(false);
            }
        },
        [isDropdownOpen],
    );

    useEventListener('keydown', handleKeyDown);

    useEffect(() => {
        if (isDropdownOpen && buttonRef.current) {
            const menuItemRect = buttonRef.current
                .closest('.relative')
                ?.getBoundingClientRect();

            if (menuItemRect) {
                setDropdownPosition({
                    left: menuItemRect.right + window.scrollX - 16,
                    top: menuItemRect.bottom + window.scrollY - 8,
                });
            }
        }
    }, [isDropdownOpen]);

    const handleAction = (action: () => void) => {
        action();
        setIsDropdownOpen(false);
        setIsHovered(false);
    };

    return (
        <div className="relative max-w-[224px]" onClick={onClick}>
            <div
                className={cn(
                    'group flex cursor-pointer items-center justify-between gap-1 rounded-lg px-2 py-1.5 transition-colors duration-[var(--duration-fast)]',
                    active
                        ? 'bg-[var(--color-secondary-default)]'
                        : isHovered
                          ? 'bg-[var(--color-secondary-hover)]'
                          : '',
                    className,
                )}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => {
                    if (!isDropdownOpen) {
                        setIsHovered(false);
                    }
                }}
            >
                <span
                    className={cn(
                        'typo-p_14_20 min-w-0 flex-1 truncate',
                        active
                            ? 'font-bold text-[var(--color-neutral-white)]'
                            : isHovered
                              ? 'text-[var(--color-neutral-white)]'
                              : 'font-normal text-[var(--color-text-primary)]',
                    )}
                >
                    {children}
                </span>

                <button
                    className={cn(
                        'flex size-4 cursor-pointer items-center justify-center',
                    )}
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsDropdownOpen(!isDropdownOpen);

                        if (!active) {
                            setIsHovered(true);
                        }
                    }}
                    ref={buttonRef}
                    type="button"
                >
                    <ThreeDotsIcon
                        className={cn(
                            'text-[var(--color-neutral-white)] transition-none',
                            !isHovered && 'opacity-0',
                        )}
                        size={16}
                    />
                </button>
            </div>

            {isDropdownOpen &&
                createPortal(
                    <div ref={dropdownRef}>
                        <DropdownMenu
                            dropdownPositionStyle={{
                                left: `${dropdownPosition.left}px`,
                                position: 'absolute',
                                top: `${dropdownPosition.top}px`,
                            }}
                            onDelete={() => handleAction(onDelete)}
                            onRename={() => handleAction(onRename)}
                        />
                    </div>,
                    document.body,
                )}
        </div>
    );
};

MenuItem.displayName = 'MenuItem';
