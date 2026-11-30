export const MIN_PASSWORD_LENGTH = 8;

const MESSAGES = {
    passwordTooShort: `Your password needs at least ${MIN_PASSWORD_LENGTH} characters.`,
    passwordsDiffer: "The two passwords do not match."
};

export function findPasswordProblem(password, confirmation){
    if (password.length < MIN_PASSWORD_LENGTH) {
        return MESSAGES.passwordTooShort;
    }
    if (password !== confirmation) {
        return MESSAGES.passwordsDiffer;
    }
    return null;
}
