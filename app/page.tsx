import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { data, error } = await supabase.from('products').select('*')

  return (
    <main>
      <h1>BatikNusantara</h1>
      {error ? (
        <p>Koneksi gagal: {error.message}</p>
      ) : (
        <p>✅ Supabase terhubung!</p>
      )}
    </main>
  )
}