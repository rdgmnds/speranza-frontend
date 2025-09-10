import styles from './styles.module.scss';
import { Button } from '../components/button';

import { api } from '@/services/api';
import { getCookieServer } from '@/lib/cookieServer';

export default function Category(){

    async function handleRegisterCategory(formData: FormData){
        "use server"

        const category = formData.get("category");

        if (!category){
            return;
        }

        const data = {
            name: category,
        }

        const token = await getCookieServer();

        try{
            const response = await api.post("/category", data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        } catch(err) {
            console.log(err);
        }

    }

    return(

        <main className={styles.container}>
            <h1>Criar categoria de produto</h1>

            <form action={handleRegisterCategory} className={styles.form}>
                <input
                    type='text'
                    required
                    name='category'
                    placeholder='Digite o nome da categoria'
                    className={styles.input}
                />

                <Button name="Cadastrar"/>

            </form>
        </main>

    )
}