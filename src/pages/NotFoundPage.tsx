import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold text-blue-500">
        404
      </h1>

      <p className="text-gray-600">
        요청하신 페이지를 찾을 수 없습니다.
      </p>

      <Link
        to="/"
        className="rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-600"
      >
        홈으로 돌아가기
      </Link>
    </main>
  )
}

export default NotFoundPage