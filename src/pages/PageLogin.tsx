import styles from '../style/pages/PageLogin.module.scss';

import { Button, Card, TextField } from 'material/react';

import { useTranslation } from 'react-i18next';

import LoginService from '../domain/services/LoginService';

// const Logo = lazy(
//   () => import("../assets/static/friendly-hausmer-com.svg?react"),
// );

const PageLogin = () => {
    const { t } = useTranslation();

    const service = new LoginService();

    return (
        <div className={styles.page}>
            <div className={styles.substrate}>
                <Card className={Array.from([styles.card, 'material-card-flat']).join(' ')}>
                    <div className={styles.content}>
                        <div className={styles.heading}>
                            <h2>{t('page_login_heading_sign_in')}</h2>
                            <p>{t('page_login_heading_description_sign_in')}</p>
                        </div>
                        <form className={styles.form} onSubmit={event => {
                            event.preventDefault();
                            event.stopPropagation();

                            console.log(service.sendRequest(new FormData(event.currentTarget)));
                        }}>
                            <TextField type={'email'} name={'email'} required variant="outlined" label={t('page_login_placeholder_email')}/>
                            <div className={styles.actions}>
                                <Button variant="text">{t('page_login_action_create_account')}</Button>
                                <Button type={"submit"}>{t('page_login_action_next')}</Button>
                            </div>
                        </form>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default PageLogin;
