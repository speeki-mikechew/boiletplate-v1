import { TextField } from '@components/molecules/TextField/TextField';
import { Modal, ModalProps } from '@components/organisms/Modal/Modal';
import { validationMessages } from '@shared/validations';

import { useForm } from 'react-hook-form';
import * as yup from 'yup';

import { yupResolver } from '@hookform/resolvers/yup';

interface RenameChatModalProps extends Pick<ModalProps, 'onClose' | 'open'> {
    values: RenameChatFormSchemaValues;
}

//TODO: integrate with the backend
export const RenameChatModal = ({
    onClose,
    open,
    values,
}: RenameChatModalProps) => {
    const {
        formState: { errors, isDirty, isValid },
        handleSubmit: handleFormSubmit,
        register,
        watch,
    } = useForm<RenameChatFormSchemaValues>({
        mode: 'onChange',
        resolver: yupResolver(RenameChatFormSchema),
        values,
    });

    const handleSubmit = handleFormSubmit(
        (data: RenameChatFormSchemaValues) => {
            console.log('rename chat', data);
        },
    );

    const upsertLoading = false;

    const submitButtonDisabled =
        upsertLoading || !isValid || (isValid && !isDirty);

    return (
        <Modal
            description={`Change name of chat: ${values.chat.name}.`}
            onClose={onClose}
            onSubmit={handleSubmit}
            open={open}
            submitButton={{
                disabled: submitButtonDisabled,
                text: 'Rename chat',
            }}
            title="Rename chat"
        >
            <TextField
                {...register('chat.name')}
                errorMessage={errors.chat?.name?.message}
                maxLength={75}
                showCounter
                state={errors.chat?.name ? 'error' : 'default'}
                value={watch('chat.name')}
            />
        </Modal>
    );
};

const RenameChatFormSchema = yup.object({
    chat: yup
        .object({
            id: yup.string().required(validationMessages.FIELD_CANNOT_BE_EMPTY),
            name: yup
                .string()
                .required(validationMessages.FIELD_CANNOT_BE_EMPTY),
        })
        .required(validationMessages.FIELD_CANNOT_BE_EMPTY),
});

type RenameChatFormSchemaValues = yup.InferType<typeof RenameChatFormSchema>;
