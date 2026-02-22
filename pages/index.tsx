import Head from 'next/head';
import { TickerList } from '../components/TickerList';
import { AddTickerForm } from '../components/AddTickerForm';
import { Toaster } from '../components/Toaster';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <Head>
        <title>Data Flow Solution</title>
      </Head>

      <Toaster />

      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-black tracking-tight mb-2">
            <span className="text-blue-500">High Throughput </span>Data Flow Solution
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <AddTickerForm />

            <section className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
              <div className="flex justify-between text-xs text-gray-500 uppercase px-2 mb-4 font-bold tracking-widest">
                <span>Asset</span>
                <span>Live Price</span>
              </div>
              <TickerList />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}