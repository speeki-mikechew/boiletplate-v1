/**
 * Every variable need to have suffix 'Var' and should have description above
 */
// export const exampleNameVar = makeVar<boolean>(false);

import { makeVar } from '@apollo/client';
import { FileElement } from '@components/molecules/AIChatInput/AIChatInput';

/**
 * Variables for storing pending chat message
 */
export const pendingChatMessageVar = makeVar<{
    message: string;
    attachedFiles: FileElement[];
}>({
    attachedFiles: [],
    message: '',
});

export const resetVars = () => {};
