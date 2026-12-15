import style from '@src/style/pages/page-auth.module.scss';

import axios, { type AxiosResponse, HttpStatusCode } from 'axios';

import { toNumber } from '@src/app/helper/helper-to-of-type';

import { type SubmitEvent, useEffect, useState } from 'react';

import { useTranslation } from 'react-i18next';

import { isStringNonEmpty } from '@src/app/helper/helper-is-of-type';

import { Button, Card, LoadingIndicator, TextField } from 'material/react';

import Anchor from '@src/components/elements/element-anchor';

import AuthService from '@src/domain/services/auth/auth-service';
import SessionService, { type Session } from '@src/domain/services/session-service';

const authService = new AuthService();
const sessionService = new SessionService();

const PageAuth = () => {
    const { t } = useTranslation();

    const [currentEmail, setCurrentEmail] = useState<string | undefined>(undefined);

    const [loading, setLoading] = useState<boolean>(false);

    const [session, setSession] = useState<Session | null>(null);

    useEffect(() => {
        if (session) {
            console.debug('Session:', session);
        }
    }, [session]);

    const handleRegister = () => {
        window.open(__CONFIG__.originalClientUrl + '/sign-up');
    };

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (loading) {
            throw new Error('Request from the form is being processed.');
        }

        const formData = new FormData(event.currentTarget);

        console.debug('PageLogin (handleSubmit):', JSON.stringify(Object.fromEntries(formData)));

        const email = currentEmail ?? formData.get('email') as string;
        const code = formData.get('code') as string;

        setLoading(true);

        try {
            let response: AxiosResponse<string | Session> | null = null;

            if (isStringNonEmpty(email) && email != currentEmail) {
                response = await authService.sendEmailRequest({
                    email: email
                });
                setCurrentEmail(email);
            } else if (isStringNonEmpty(code)) {
                response = await authService.sendCodeRequest({
                    email: email,
                    code: toNumber(code)
                });
            } else {
                throw new Error('Unknown type of request.');
            }

            if (response != null && isStringNonEmpty(email) && isStringNonEmpty(code)) {
                setSession(await sessionService.setCurrentSession(response.data as Session));
            }

            console.debug('Response:', response);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error.response?.status === HttpStatusCode.BadRequest) {
                    console.error(error.response.data as string);
                } else {
                    console.error(error.message as string);
                }
            } else {
                console.error(error);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={style.page}>
            <div className={style.substrate}>
                <Card className={Array.from([style.card, 'material-card--flat']).join(' ')}>
                    {loading && (<LoadingIndicator className={style.loading} size={76}/>)}
                    <div className={style.content}>
                        <div className={style.heading}>
                            <h2>{t('login.heading.sign_in')}</h2>
                            <p>{t('login.heading.description.sign_in')}</p>
                        </div>
                        <form className={style.form} onSubmit={handleSubmit}>
                            <div className={style.fields}>
                                <TextField type={'email'} name={'email'} variant={'outlined'}
                                           label={t('login.field.label.enter_email')}
                                           value={currentEmail}
                                           autocomplete={'off'}
                                           disabled={isStringNonEmpty(currentEmail)}/>
                                {isStringNonEmpty(currentEmail) &&
                                    <TextField type={'text'} name={'code'} variant={'outlined'} autocomplete={'off'}
                                               label={t('login.field.label.enter_code')} placeholder={'0000-0000'}
                                               inputMode={'numeric'} pattern={'\\d{4}-\\d{4}'}
                                               disabled={!isStringNonEmpty(currentEmail)}/>}
                            </div>
                            <p>{t('login.description.original_client')} <Anchor
                                href={__CONFIG__.originalClientUrl}>{t('login.actions.anchor.original_client')}</Anchor>
                            </p>
                            <div className={style.actions}>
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
