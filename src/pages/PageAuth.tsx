import styles from '../style/pages/PageAuth.module.scss';

import axios, { HttpStatusCode } from 'axios';

import { type SubmitEvent, useState } from 'react';

import { useTranslation } from 'react-i18next';

import { isStringNonEmpty } from '../app/helper/helper-is-of-type';

import { Button, Card, Chip, Chips, LoadingIndicator, TextField } from 'material/react';

const loginService = new AuthService();

const PageAuth = () => {
    const { t } = useTranslation();

    const [errorMessageEmailRequest, setEmailMessageEmailRequest] = useState<string | null>(null);
    const [currentEmail, setCurrentEmail] = useState<string | null>(null);

    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (loading) {
            throw new Error('Request from the form is being processed.');
        }

        const formData = new FormData(event.currentTarget);

        console.debug('PageLogin (handleSubmit):', JSON.stringify(Object.fromEntries(formData)));

        const email = formData.get('email') as string;

        setLoading(true);

        try {
            const response = await loginService.sendEmailRequest({ email });

            console.debug('PageLogin (handleSubmit) response:', response, response.data);

            setCurrentEmail(email);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.status === HttpStatusCode.BadRequest) {
                    setEmailMessageEmailRequest(error.response.data as string);
                } else {
                    setEmailMessageEmailRequest(error.message as string);
                }
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.substrate}>
                <Card className={Array.from([styles.card, 'material-card--flat']).join(' ')}>
                    {loading && (<LoadingIndicator className={styles.loading} size={72}/>)}
                    <div className={styles.content}>
                        <div className={styles.heading}>
                            <h2>{t('login.heading.sign_in')}</h2>
                            <p>{t('login.heading.description.sign_in')}</p>
                            {isStringNonEmpty(currentEmail) && <Chips><Chip>{currentEmail}</Chip></Chips>}
                        </div>
                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.fields}>
                                <TextField type={'email'} name={'email'} variant="outlined" autocomplete={'off'} label={t('login.field.label.enter_email')} {...(isStringNonEmpty(errorMessageEmailRequest) && { supportingText: errorMessageEmailRequest })}/>
                            </div>
                            <div className={styles.actions}>
                                {/** TODO Добавить временное создание профиля через web.getfriend.ly/sign-up используя window.open */}
                                <Button type={'button'}
                                        variant={'text'}>{t('login.actions.register')}</Button>
                                <Button type={'submit'} variant={'filled'}
                                        disabled={loading}>{t('login.actions.next')}</Button>
                            </div>
                        </form>
                    </div>
                </Card>
                {/** TODO Добавить футер с указанием авторства */}
            </div>
        </div>
    );
};

export default PageAuth;
