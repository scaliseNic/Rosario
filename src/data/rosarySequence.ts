import {
  signOfTheCross,
  apostlesCreed,
  ourFather,
  hailMary,
  gloryBe,
  fatimaPrayer,
  hailHolyQueen,
  closingPrayer,
  getMysterySetById,
  type MysterySetId,
  type PrayerText,
} from './prayers';

export type StepKind =
  | 'sign-of-the-cross'
  | 'apostles-creed'
  | 'our-father'
  | 'hail-mary'
  | 'glory-be'
  | 'fatima-prayer'
  | 'hail-holy-queen'
  | 'closing-prayer'
  | 'mystery-intro'
  | 'decade';

export interface RosaryStep {
  index: number;
  kind: StepKind;
  title: PrayerText['title'];
  body: PrayerText['body'];
  mysteryNumber?: number;
  beadCount?: number;
}

const HAIL_MARY_COUNT = 10;

function buildDecadeSteps(
  mysteryNumber: number,
  mysteryTitle: PrayerText['title'],
  mysteryMeditation: PrayerText['body'],
): RosaryStep[] {
  const steps: RosaryStep[] = [];

  steps.push({
    index: 0,
    kind: 'mystery-intro',
    title: mysteryTitle,
    body: mysteryMeditation,
    mysteryNumber,
  });

  for (let i = 0; i < HAIL_MARY_COUNT; i++) {
    steps.push({
      index: 0,
      kind: 'hail-mary',
      title: hailMary.title,
      body: hailMary.body,
      mysteryNumber,
      beadCount: i + 1,
    });
  }

  steps.push({
    index: 0,
    kind: 'glory-be',
    title: gloryBe.title,
    body: gloryBe.body,
    mysteryNumber,
  });

  steps.push({
    index: 0,
    kind: 'fatima-prayer',
    title: fatimaPrayer.title,
    body: fatimaPrayer.body,
    mysteryNumber,
  });

  return steps;
}

export function buildRosarySequence(mysterySetId: MysterySetId): RosaryStep[] {
  const mysterySet = getMysterySetById(mysterySetId);
  const steps: RosaryStep[] = [];

  // Opening prayers
  steps.push({
    index: 0,
    kind: 'sign-of-the-cross',
    title: signOfTheCross.title,
    body: signOfTheCross.body,
  });

  steps.push({
    index: 0,
    kind: 'apostles-creed',
    title: apostlesCreed.title,
    body: apostlesCreed.body,
  });

  steps.push({
    index: 0,
    kind: 'our-father',
    title: ourFather.title,
    body: ourFather.body,
  });

  steps.push({
    index: 0,
    kind: 'hail-mary',
    title: hailMary.title,
    body: hailMary.body,
  });

  steps.push({
    index: 0,
    kind: 'glory-be',
    title: gloryBe.title,
    body: gloryBe.body,
  });

  steps.push({
    index: 0,
    kind: 'fatima-prayer',
    title: fatimaPrayer.title,
    body: fatimaPrayer.body,
  });

  // Five decades
  for (let m = 0; m < 5; m++) {
    const mystery = mysterySet.mysteries[m];
    const decadeSteps = buildDecadeSteps(
      m + 1,
      mystery.title,
      mystery.meditation,
    );
    steps.push(...decadeSteps);
  }

  // Closing prayers
  steps.push({
    index: 0,
    kind: 'hail-holy-queen',
    title: hailHolyQueen.title,
    body: hailHolyQueen.body,
  });

  steps.push({
    index: 0,
    kind: 'closing-prayer',
    title: closingPrayer.title,
    body: closingPrayer.body,
  });

  // Re-index all steps
  return steps.map((step, i) => ({ ...step, index: i }));
}

// 6 opening prayers + 5 decades x 13 steps + 2 closing prayers = 73.
export const TOTAL_STEPS = 73;
