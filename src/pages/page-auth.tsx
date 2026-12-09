import styles from '@src/style/pages/page-auth.module.scss';

import axios, { HttpStatusCode } from 'axios';

import { type SubmitEvent, useState } from 'react';

import { useTranslation } from 'react-i18next';

import { isStringNonEmpty } from '@src/app/helper/helper-is-of-type';

import { Button, Card, LoadingIndicator, TextField } from 'material/react';

import AuthService from '@src/domain/services/auth/auth-service';

const loginService = new AuthService();

const PageAuth = () => {
    const { t } = useTranslation();

    const [errorMessageSubmit, setErrorMessageSubmit] = useState<string | null>(null);
    const [currentEmail, setCurrentEmail] = useState<string | null>(null);

    const [loading, setLoading] = useState<boolean>(false);

    const handleRegister = () => {
        window.open('https://web.getfriend.ly/sign-up');
    };

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        try {
            if (loading) {
                throw new Error('Request from the form is being processed.');
            }

            const formData = new FormData(event.currentTarget);

            console.debug('PageLogin (handleSubmit):', JSON.stringify(Object.fromEntries(formData)));

            const email = currentEmail ?? formData.get('email') as string;

            if (!isStringNonEmpty(email)) {
                throw new Error('Email is required.');
            }

            setErrorMessageSubmit(null);
            setLoading(true);

            try {
                const response = await loginService.sendEmailRequest({ email });

                console.debug('PageLogin (handleSubmit) response:', response, response.data);

                setCurrentEmail(email);
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    if (error.response?.status === HttpStatusCode.BadRequest) {
                        setErrorMessageSubmit(error.response.data as string);
                    } else {
                        setErrorMessageSubmit(error.message as string);
                    }
                }
            } finally {
                setLoading(false);
            }
        } catch (error) {
            setErrorMessageSubmit(String(error));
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
                        </div>
                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.fields}>
                                <TextField type={'email'} name={'email'} variant="outlined"
                                           autocomplete={'off'} label={t('login.field.label.enter_email')}
                                           value={currentEmail ?? undefined}
                                           supportingText={errorMessageSubmit ?? undefined}
                                           disabled={isStringNonEmpty(currentEmail)}/>
                                {isStringNonEmpty(currentEmail) && <TextField type={'text'} name={'code'} variant="outlined" autocomplete={'off'}
                                           label={t('login.field.label.enter_code')} placeholder={'0000-0000'}
                                           disabled={!isStringNonEmpty(currentEmail)} />}
                            </div>
                            <div className={styles.actions}>
                                <Button type={'button'} variant={'text'} onClick={handleRegister}>
                                    {t('login.actions.register')}
                                </Button>
                                <Button type={'submit'} variant={'filled'} disabled={loading}>
                                    {t('login.actions.next')}
                                </Button>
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
