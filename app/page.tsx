import ChatBox from "@/components/ChatBox";
import DocumentsList from "@/components/DocumentsList";
import Navbar from "@/components/Navbar";
import UploadCard from "@/components/UploadCard";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="mx-auto w-full max-w-[1400px] px-5 py-8 sm:px-6 lg:px-8">
        {/* Upload Section */}
        <UploadCard />

        {/* Main Workspace */}
        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-12">
          {/* Documents */}
          <aside className="xl:col-span-4">
            <DocumentsList />
          </aside>

          {/* Chat */}
          <section className="xl:col-span-8">
            <ChatBox />
          </section>
        </div>
      </section>
    </main>
  );
}