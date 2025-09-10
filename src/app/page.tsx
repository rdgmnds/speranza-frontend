import styles from './page.module.scss';
import { api } from '@/services/api';

import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default function Page(){

  // LOGA USUÁRIO
  async function handleLogin(formData: FormData){
    "use server"

    const email = formData.get("email");
    const password = formData.get("password");

    if (!email || !password){
      return;
    }

    try{
      const response = await api.post('/session', {
        email,
        password,
      })

      if (!response.data.token){
        return;
      }

      // guarda token nos cookies
      const useCookies = await cookies();
      useCookies.set("session", response.data.token, {
        maxAge: 60 * 60 * 24 * 30 * 1000,
        path: "/",
        httpOnly: false,
        secure: process.env.NODE_ENV === "production",
      }); 

    }catch(err){
      return;
    }

    redirect('/dashboard');

  }

  return(
    <>
      <div className={styles.containerCenter}>

        <Image
          src={"/logo.png"}
          alt="Logo da pizzaria Speranza"
          width={300}
          height={140}
          quality={100}
        />

        <section className={styles.login}>
          <form action={handleLogin}>
            <input
              type='email'
              required
              name='email'
              placeholder='Digite seu e-mail'
              className={styles.input}
            />

            <input
              type='password'
              required
              name='password'
              placeholder='***********'
              className={styles.input}
            />

            <button type='submit'>
              Acessar
            </button>
          </form>

          <Link href='/signup' className={styles.text}>
            Não tem uma conta? Clique aqui!
          </Link>       

        </section>

      </div>
    </>
  )
}