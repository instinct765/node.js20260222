export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b bg-white">
        <h1 className="text-xl font-bold">AI Chat Assistant</h1>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
            Settings
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700">
            Clear Chat
          </button>
        </div>
      </header>

      {/* Chat Window */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="flex flex-col gap-4">
          {/* Messages will go here */}
        </div>
      </main>

      {/* Input Form */}
      <footer className="p-4 bg-white border-t">
        <form className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Type your message here..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-6 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Send
          </button>
        </form>
      </footer>
    </div>
  );
}
