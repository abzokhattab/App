import ONYXKEYS from '@src/ONYXKEYS';

import Onyx from 'react-native-onyx';

function clearSubmitToEmployerRequest() {
    return Onyx.set(ONYXKEYS.RAM_ONLY_SUBMIT_TO_EMPLOYER_REQUEST, null);
}

// eslint-disable-next-line hosted/prefer-default-export -- Action files use named exports so callers stay consistent as more actions are added
export {clearSubmitToEmployerRequest};
