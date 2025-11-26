import { EducationalModule } from "./types";

export const educationalModules: EducationalModule[] = [
  {
    id: "sleep-hygiene",
    title: "Sleep Hygiene for Night Shift Nurses",
    description: "Essential practices to improve sleep quality for night shift workers",
    relevantForPoorSleep: true,
    content: `
# Sleep Hygiene for Night Shift Nurses

Night shift work disrupts your body's natural circadian rhythm. Here are key strategies:

## Before Your Shift
- Take a 90-minute nap 1-2 hours before your shift starts
- Avoid caffeine 4-6 hours before your planned sleep time
- Eat a light meal, not heavy foods

## During Your Shift
- Stay hydrated with water
- Take short breaks to stretch and walk
- Limit caffeine to the first half of your shift
- Use bright light exposure to stay alert

## After Your Shift
- Wear sunglasses on the drive home to block morning light
- Create a dark, cool sleeping environment (60-67°F / 15-19°C)
- Use blackout curtains or an eye mask
- Consider white noise or earplugs to block daytime sounds
- Avoid screens for 30 minutes before sleep
- Keep your bedroom dedicated to sleep only

## Consistency is Key
Try to maintain the same sleep schedule even on days off to help regulate your body clock.
    `.trim(),
  },
  {
    id: "flip-flop-schedule",
    title: "Managing Flip-Flop Sleep Schedules",
    description: "Strategies for transitioning between day and night sleep patterns",
    relevantForPoorSleep: true,
    content: `
# Managing Flip-Flop Sleep Schedules

Rotating shifts can be challenging. Here's how to adapt:

## Transitioning to Night Shifts
- **2-3 days before**: Gradually delay your bedtime by 1-2 hours each night
- **Day before**: Stay up as late as possible and sleep in the next morning
- **First night shift**: Take a 2-hour nap in the late afternoon

## Transitioning to Day Shifts
- **After last night shift**: Stay awake during the day (resist napping)
- **That evening**: Go to bed at your normal nighttime hour
- **Use light exposure**: Get bright light in the morning to reset your clock

## Quick Rotation Tips
- If rotating every 2-3 days, try to keep a consistent sleep time
- Naps are your friend: 20-30 minute power naps can help bridge transitions
- Don't fight extreme sleepiness - find safe times to rest

## Week-Long Schedules
- Maintain night shift sleep patterns through your days off if possible
- If returning to day schedule on days off, use bright morning light to transition

## Safety First
Never drive when extremely drowsy. Consider a 20-minute nap before driving home after night shifts.
    `.trim(),
  },
  {
    id: "fatigue-risks",
    title: "Understanding Fatigue Risks in Healthcare",
    description: "How fatigue impacts safety and performance in nursing",
    relevantForPoorSleep: false,
    content: `
# Fatigue Risks and Occupational Safety

Fatigue in healthcare workers poses serious risks to both patients and nurses.

## Impact on Performance
- **Reaction time**: Fatigue slows reaction time similar to alcohol impairment
- **Decision making**: Tired nurses make more errors in judgment
- **Medication errors**: Fatigue increases the risk of medication mistakes
- **Patient safety**: Studies show increased adverse events with fatigued staff
- **Needlestick injuries**: Higher risk when coordination is impaired

## Warning Signs of Dangerous Fatigue
- Difficulty focusing on tasks
- Frequent yawning and heavy eyelids
- Microsleeps (brief unintended sleep episodes)
- Irritability and mood changes
- Making simple mistakes
- Difficulty remembering recent actions

## Risk Management Strategies
- **Track your sleep**: Use this app to identify patterns
- **Take breaks**: Short rest breaks during shifts help maintain alertness
- **Stay hydrated**: Dehydration worsens fatigue
- **Strategic caffeine**: Use early in shift, not late
- **Speak up**: Tell your supervisor if you're too tired to work safely
- **Partner system**: Watch out for colleagues showing signs of fatigue

## Institutional Solutions
- Adequate staffing levels reduce overtime and fatigue
- Limit consecutive night shifts
- Provide rest areas for breaks
- Fatigue risk management policies

## Your Responsibility
As a healthcare professional, you have a duty to ensure you're fit to work safely. If you're dangerously fatigued, it's okay to ask for help or call in sick.

Remember: Taking care of yourself is taking care of your patients.
    `.trim(),
  },
];

export function getRecommendedModule(averageQuality: number): EducationalModule | null {
  if (averageQuality >= 3) {
    return null; // No recommendation needed for good sleep
  }

  // Return the first module marked as relevant for poor sleep
  const relevantModules = educationalModules.filter((m) => m.relevantForPoorSleep);

  if (relevantModules.length === 0) return null;

  // Randomly pick one relevant module
  return relevantModules[Math.floor(Math.random() * relevantModules.length)];
}
