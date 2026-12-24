const questions = [
  ['프로젝트 주제를 미리 정해야 하나요?', '미리 정할 필요는 없습니다. 3~4주차에 운영진과 커피챗으로 내 관심사를 충분히 고민한 뒤, 내게 레버리지가 가장 크고 유의미한 주제를 정합니다. 1·2기에서는 국시 오답 분석 자동화, 골프 스윙 3D 비교, 자소서 편집기 같은 프로젝트가 나왔습니다.'],
  ['언제 어디서 만나나요?', '3기는 2027년 1월 9일(토)부터 4주간, 매주 토요일 오후 3시–6시에 연세대학교 도서관에서 만납니다. 세부 공간은 확정되면 안내합니다.'],
  ['신청하면 바로 결제하나요?', '신청만으로 결제나 참여가 확정되지 않습니다. 운영진이 연락드려 세부 공간과 결제 방법을 안내하고, 안내를 확인한 뒤 참여를 확정합니다.'],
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
