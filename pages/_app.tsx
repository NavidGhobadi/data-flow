import "@/styles/globals.css";
import type { AppProps } from 'next/app'
import { MSWProvider } from '../mocks/MSWProvider'
import { Layout } from '../components/Layout'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MSWProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </MSWProvider>
  )
}