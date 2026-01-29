import { assert } from "tsafe/assert";
import { Template } from "./Template";
import { useI18n } from "./i18n";
import { useKcContext } from "./KcContext";
import { Info } from "./Info";
import { LoginForm } from "./LoginForm";
import { SocialProviders } from "./SocialProviders";

export function Login() {
    const { kcContext } = useKcContext();
    assert(kcContext.pageId === "login.ftl");

    const { msg } = useI18n();

    return (
        <Template
            displayMessage={!kcContext.messagesPerField.existsError("username", "password")}
            headerNode={msg("loginAccountTitle")}
            displayInfo={
                kcContext.realm.password &&
                kcContext.realm.registrationAllowed &&
                !kcContext.registrationDisabled
            }
            infoNode={<Info />}
            socialProvidersNode={
                kcContext.realm.password && kcContext.social !== undefined && <SocialProviders />
            }
        >
            <LoginForm />
        </Template>
    );
}
