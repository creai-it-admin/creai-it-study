const questions = [
  ['프로젝트 주제를 미리 정해야 하나요?', '수업을 들으며 튜터와 두 주제를 정합니다. 2기에서는 한 학생이 의사 국가시험 오답 분석을 자동화하는 일과 골프 스윙을 비교하는 3D 모델에 도전하기로 했습니다.'],
  ['언제 어디서 만나나요?', '신청할 때 시작 가능한 날짜와 토요일·일요일 중 가능한 시간대를 알려 주세요. 일정이 맞는 분들을 모아 시간과 장소를 안내합니다.'],
  ['신청하면 바로 결제하나요?', '신청 단계에서는 결제하지 않습니다. 운영진이 연락드리면 일정과 장소를 확인한 후 참여를 확정합니다.'],
  ['수료 후에도 비용이 드나요?', '수료생은 별도 회비 없이 CREAI+IT 커뮤니티에 참여합니다. 기수별 모임과 프로젝트 소식은 멤버에게 먼저 안내합니다.'],
];

export function StudyGuide() {
  return (
    <div className="questions">
      {questions.map(([question, answer]) => (
        <details key={question} name="guide">
          <summary>{question}<span aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
