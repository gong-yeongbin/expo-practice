// 목 API 의 응답 지연. 앱에서는 실제 네트워크처럼 로딩 상태가 보이게 하고, 테스트에서는 바로 응답한다.
const MOCK_LATENCY_MS = process.env.NODE_ENV === 'test' ? 0 : 400;

// 서버 응답처럼 복사본을 돌려준다. 호출한 쪽이 목 데이터 원본을 바꾸지 못하게 하기 위해서다.
export function mockResponse<T>(data: T): Promise<T> {
  const copy: T = JSON.parse(JSON.stringify(data));
  return new Promise((resolve) => setTimeout(() => resolve(copy), MOCK_LATENCY_MS));
}
