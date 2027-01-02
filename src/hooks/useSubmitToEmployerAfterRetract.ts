import {clearSubmitToEmployerRequest} from '@libs/actions/clearSubmitToEmployerRequest';
import {isOpenReport} from '@libs/ReportUtils';

import ONYXKEYS from '@src/ONYXKEYS';
import type {Report} from '@src/types/onyx';

import type {OnyxEntry} from 'react-native-onyx';

import {useIsFocused} from '@react-navigation/native';
import {useEffect, useEffectEvent} from 'react';

import useOnyxState from './useOnyxState';

/**
 * Continues "Submit to my employer" from the self-submit explainer: the choice retracts the report, and the picker can
 * only open once the server has confirmed that. A failed retraction leaves its report action pending, so nothing opens.
 */

type UseSubmitToEmployerAfterRetractParams = {
    report: OnyxEntry<Report>;
    /** Whether selected expenses disable the report's own actions, which the picker then waits for */
    isDisabled?: boolean;
    /** Runs from an effect, so it can't read Onyx once, and it must only ask for the approver, never submit */
    onRetracted: () => void;
};

function useSubmitToEmployerAfterRetract({report, isDisabled = false, onRetracted}: UseSubmitToEmployerAfterRetractParams) {
    const isFocused = useIsFocused();
    // More must finish closing before presenting the picker. The Search side panel can stay open.
    const isReadyForPicker = useOnyxState((state) => {
        const request = state[ONYXKEYS.RAM_ONLY_SUBMIT_TO_EMPLOYER_REQUEST];
        if (!request || request.reportID !== report?.reportID) {
            return false;
        }
        const retractAction = state[`${ONYXKEYS.COLLECTION.REPORT_ACTIONS}${request.reportID}`]?.[request.retractActionID];
        const modal = state[ONYXKEYS.RAM_ONLY_MODAL];
        return !!retractAction && !retractAction.pendingAction && !modal?.willAlertModalBecomeVisible && !modal?.isModalComponentVisible;
    });

    const askForApprover = useEffectEvent(() => {
        clearSubmitToEmployerRequest();
        // The user may have resubmitted the report while this request waited.
        if (!isOpenReport(report)) {
            return;
        }
        onRetracted();
    });

    useEffect(() => {
        if (!isFocused || isDisabled || !isReadyForPicker) {
            return;
        }
        askForApprover();
    }, [isFocused, isDisabled, isReadyForPicker]);
}

export default useSubmitToEmployerAfterRetract;
