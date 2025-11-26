import { cn } from '@assets/lib/utils';
import { EditIcon } from '@assets/icons/EditIcon';
import { DeleteIcon } from '@assets/icons/DeleteIcon';
import { ReactNode, CSSProperties } from 'react';

export interface DropdownMenuProps {
    className?: string;
    onDelete: () => void;
    onRename: () => void;
    dropdownPositionStyle?: CSSProperties;
}

interface MenuItemProps {
    children: ReactNode;
    hoverBg: string;
    icon: ReactNode;
    onClick: () => void;
    textColor: string;
}

const MenuItem = ({
    children,
    hoverBg,
    icon,
    onClick,
    textColor,
}: MenuItemProps) => (
    <button
        className={cn(
            'flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 transition-colors duration-[var(--duration-fast)]',
            hoverBg,
        )}
        onClick={(e) => {
            e.stopPropagation();
            onClick();
        }}
    >
        {icon}
        <span className={cn('text-sm font-normal', textColor)}>{children}</span>
    </button>
);

export const DropdownMenu = ({
    className,
    dropdownPositionStyle,
    onDelete,
    onRename,
}: DropdownMenuProps) => {
    return (
        <div
            className={cn(
                'w-31 rounded-xl border border-[var(--color-neutral-dividers)] bg-[var(--color-neutral-white)] p-2',
                className,
            )}
            style={dropdownPositionStyle}
        >
            <MenuItem
                hoverBg="hover:bg-[var(--color-ui-hover-background)]"
                icon={
                    <EditIcon
                        className="text-[var(--color-text-primary)]"
                        size={16}
                    />
                }
                onClick={onRename}
                textColor="text-[var(--color-text-primary)]"
            >
                Rename
            </MenuItem>

            <MenuItem
                hoverBg="hover:bg-[var(--color-semantic-error-bg)]"
                icon={
                    <DeleteIcon
                        className="text-[var(--color-semantic-error)]"
                        size={16}
                    />
                }
                onClick={onDelete}
                textColor="text-[var(--color-semantic-error)]"
            >
                Delete
            </MenuItem>
        </div>
    );
};

DropdownMenu.displayName = 'DropdownMenu';
