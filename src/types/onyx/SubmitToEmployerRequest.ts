/** A "Submit to my employer" choice from the self-submit explainer that still has to open the submit-to picker */
type SubmitToEmployerRequest = {
    /** The report to submit again after its retraction */
    reportID: string;

    /** The retraction's report action, which stays pending until the server confirms it */
    retractActionID: string;
};

export default SubmitToEmployerRequest;
