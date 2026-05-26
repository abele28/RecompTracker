export type Day = {
  date: string;
  wd: string;
  wk: number;
  blk: string;
  title: string;
  body: string;
};

export const plan: Day[] = [

// BRIDGE: TRAVEL (5/27 - 5/30)

{ date:'2026-05-27', wd:'Wed', wk:0, blk:'BRIDGE', title:'LOWER B', body:`
Lower B in your tracker.
Last session before travel.

1650 / 135P / 155C / 55F
`},

{ date:'2026-05-28', wd:'Thu', wk:0, blk:'BRIDGE', title:'TRAVEL DAY (DALLAS TO NASHVILLE)', body:`
Rest. Walk every two hours.
Pack protein. Hydrate. Stretch hips at gas stops.

1650 / 135P / 155C / 55F
`},

{ date:'2026-05-29', wd:'Fri', wk:0, blk:'BRIDGE', title:'TRAVEL DAY (NASHVILLE TO VA)', body:`
Rest. Same as yesterday.
Walk 10 min when you arrive. Sleep early.

1650 / 135P / 155C / 55F
`},

{ date:'2026-05-30', wd:'Sat', wk:0, blk:'BRIDGE', title:'SETTLE IN VA', body:`
Optional 3 mi very easy run. Z2 only.
Skip if PF feels off. Walk 30 min instead.

1650 / 135P / 155C / 55F
`},

// WEEK 1 (5/31 - 6/6)

{ date:'2026-05-31', wd:'Sun', wk:1, blk:'B1', title:'RIDE + UPPER A', body:`
45 min Z2 ride (conversational pace).
Then Upper A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-01', wd:'Mon', wk:1, blk:'B1', title:'LOWER A', body:`
Lower A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-02', wd:'Tue', wk:1, blk:'B1', title:'RUN', body:`
3 mi easy. Z2.
Eccentric calf raises before. Roll arches after.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-03', wd:'Wed', wk:1, blk:'B1', title:'UPPER B', body:`
Upper B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-04', wd:'Thu', wk:1, blk:'B1', title:'SWIM', body:`
30 min aerobic.
4x50 drill, 8x100 steady, 4x50 easy.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-05', wd:'Fri', wk:1, blk:'B1', title:'LOWER B', body:`
Lower B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-06', wd:'Sat', wk:1, blk:'B1', title:'LONG RUN', body:`
4 mi easy. Z2.
If PF pain >4/10, walk home. No medals for finishing.

Baseline measurement day if you haven't yet.
Take photos in good light, same clothes you'll wear every check-in.

1650 / 135P / 155C / 55F
`},

// WEEK 2 (6/7 - 6/13)

{ date:'2026-06-07', wd:'Sun', wk:2, blk:'B1', title:'RIDE + UPPER A', body:`
60 min Z2 ride.
Then Upper A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-08', wd:'Mon', wk:2, blk:'B1', title:'LOWER A', body:`
Lower A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-09', wd:'Tue', wk:2, blk:'B1', title:'RUN', body:`
3.5 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-10', wd:'Wed', wk:2, blk:'B1', title:'UPPER B', body:`
Upper B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-11', wd:'Thu', wk:2, blk:'B1', title:'SWIM', body:`
35 min aerobic.
4x50 drill, 10x100 steady, 4x50 easy.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-12', wd:'Fri', wk:2, blk:'B1', title:'LOWER B', body:`
Lower B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-13', wd:'Sat', wk:2, blk:'B1', title:'LONG RUN', body:`
5 mi easy. Z2.

CHECKPOINT:
If you weighed in, expect 3 to 4 lb down. Most of that is water and gut glycogen, not fat. Don't celebrate, don't panic.
Sleep should be steady. Lifts should feel normal or slightly better.
Energy at the desk should hold through 3pm. If it doesn't, eat a bigger lunch and a smaller dinner.

1650 / 135P / 155C / 55F
`},

// WEEK 3 (6/14 - 6/20)

{ date:'2026-06-14', wd:'Sun', wk:3, blk:'B1', title:'RIDE + UPPER A', body:`
60 min Z2 + 5x1 min Z4 (hard) w/ 2 min easy between.
Then Upper A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-15', wd:'Mon', wk:3, blk:'B1', title:'LOWER A', body:`
Lower A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-16', wd:'Tue', wk:3, blk:'B1', title:'RUN', body:`
4 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-17', wd:'Wed', wk:3, blk:'B1', title:'UPPER B', body:`
Upper B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-18', wd:'Thu', wk:3, blk:'B1', title:'SWIM', body:`
40 min aerobic.
4x50 drill, 12x100 steady, 4x50 easy.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-19', wd:'Fri', wk:3, blk:'B1', title:'LOWER B', body:`
Lower B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-20', wd:'Sat', wk:3, blk:'B1', title:'LONG RUN', body:`
6 mi easy. Z2.
Furthest run since PF. If anything feels off, abort.

1650 / 135P / 155C / 55F
`},

// WEEK 4 DELOAD + REFEED (6/21 - 6/27)

{ date:'2026-06-21', wd:'Sun', wk:4, blk:'DELOAD', title:'RIDE + UPPER A (LIGHT)', body:`
45 min Z2 ride (easy throughout).
Upper A in your tracker, drop loads to 60 percent.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-22', wd:'Mon', wk:4, blk:'DELOAD', title:'LOWER A (LIGHT)', body:`
Lower A in your tracker, drop loads to 60 percent.
Skip core and step-ups.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-23', wd:'Tue', wk:4, blk:'DELOAD', title:'RUN (SHORT)', body:`
3 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-24', wd:'Wed', wk:4, blk:'DELOAD', title:'UPPER B (LIGHT)', body:`
Upper B in your tracker, drop loads to 60 percent.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-25', wd:'Thu', wk:4, blk:'DELOAD', title:'SWIM (EASY)', body:`
30 min easy swim. Aerobic only, no quality.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-26', wd:'Fri', wk:4, blk:'DELOAD', title:'LOWER B (LIGHT)', body:`
Lower B in your tracker, drop loads to 60 percent.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-27', wd:'Sat', wk:4, blk:'REFEED', title:'EASY RUN + REFEED', body:`
4 mi easy. Z2.

CHECKPOINT (END BLOCK 1):
5 to 7 lb down if you weighed. Real fat loss starting now.
Waist probably down half an inch. Pants fitting different around the waist and hips.
If lifts dropped this week, that was the deload doing its job. They come back next week.

REFEED DAY:
2150 / 135P / 280C / 55F
Extra carbs at dinner. Rice, potatoes, oats. This is part of the program. Eat the food.
`},

// WEEK 5 (6/28 - 7/4)

{ date:'2026-06-28', wd:'Sun', wk:5, blk:'B2', title:'RIDE + UPPER A', body:`
70 min Z2 ride.
Then Upper A in your tracker. Volume goes up this block.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-29', wd:'Mon', wk:5, blk:'B2', title:'LOWER A', body:`
Lower A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-06-30', wd:'Tue', wk:5, blk:'B2', title:'RUN', body:`
4.5 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-01', wd:'Wed', wk:5, blk:'B2', title:'UPPER B', body:`
Upper B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-02', wd:'Thu', wk:5, blk:'B2', title:'SWIM', body:`
40 min aerobic.
4x50 drill, 12x100 steady, 4x50 easy.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-03', wd:'Fri', wk:5, blk:'B2', title:'LOWER B', body:`
Lower B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-04', wd:'Sat', wk:5, blk:'B2', title:'LONG RUN', body:`
6 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

// WEEK 6 (7/5 - 7/11)

{ date:'2026-07-05', wd:'Sun', wk:6, blk:'B2', title:'RIDE + UPPER A', body:`
75 min Z2 + 4x2 min Z4 w/ 3 min easy between.
Then Upper A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-06', wd:'Mon', wk:6, blk:'B2', title:'LOWER A', body:`
Lower A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-07', wd:'Tue', wk:6, blk:'B2', title:'RUN', body:`
5 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-08', wd:'Wed', wk:6, blk:'B2', title:'UPPER B', body:`
Upper B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-09', wd:'Thu', wk:6, blk:'B2', title:'SWIM', body:`
45 min aerobic.
4x50 drill, 14x100 steady, 4x50 easy.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-10', wd:'Fri', wk:6, blk:'B2', title:'LOWER B', body:`
Lower B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-11', wd:'Sat', wk:6, blk:'B2', title:'LONG RUN', body:`
7 mi easy. Z2.

CHECKPOINT:
7 to 9 lb down if you weighed. Visual change starting to show in photos against week 1.
Waist down about a full inch. Bicep probably up a quarter inch if you've been hitting protein.
Energy stable through the workday. Lifts climbing or holding.
If you're crashing midday, eat a bigger lunch.

1650 / 135P / 155C / 55F
`},

// WEEK 7 (7/12 - 7/18)

{ date:'2026-07-12', wd:'Sun', wk:7, blk:'B2', title:'RIDE + UPPER A', body:`
80 min Z2 ride.
Then Upper A in your tracker. Heavier loads this week.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-13', wd:'Mon', wk:7, blk:'B2', title:'LOWER A', body:`
Lower A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-14', wd:'Tue', wk:7, blk:'B2', title:'RUN W/ STRIDES', body:`
4 mi easy + 4x400m strides at the end (90 percent effort, 90 sec walk between).
Strides at the end. Easy miles first.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-15', wd:'Wed', wk:7, blk:'B2', title:'UPPER B', body:`
Upper B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-16', wd:'Thu', wk:7, blk:'B2', title:'SWIM', body:`
45 min with intervals.
4x50 drill, 8x100 steady, 4x50 hard descending, 4x50 easy.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-17', wd:'Fri', wk:7, blk:'B2', title:'LOWER B', body:`
Lower B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-18', wd:'Sat', wk:7, blk:'B2', title:'STEADY RUN', body:`
6 mi steady. Slightly faster than Z2 (mid Z2 to low Z3).

1650 / 135P / 155C / 55F
`},

// WEEK 8 DELOAD + REFEED (7/19 - 7/25)

{ date:'2026-07-19', wd:'Sun', wk:8, blk:'DELOAD', title:'RIDE + UPPER A (LIGHT)', body:`
45 min Z2 ride.
Upper A in your tracker, 60 percent loads.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-20', wd:'Mon', wk:8, blk:'DELOAD', title:'LOWER A (LIGHT)', body:`
Lower A in your tracker, 60 percent loads.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-21', wd:'Tue', wk:8, blk:'DELOAD', title:'RUN (SHORT)', body:`
3 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-22', wd:'Wed', wk:8, blk:'DELOAD', title:'UPPER B (LIGHT)', body:`
Upper B in your tracker, 60 percent loads.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-23', wd:'Thu', wk:8, blk:'DELOAD', title:'SWIM (EASY)', body:`
30 min easy swim. Aerobic only.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-24', wd:'Fri', wk:8, blk:'DELOAD', title:'LOWER B (LIGHT)', body:`
Lower B in your tracker, 60 percent loads.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-25', wd:'Sat', wk:8, blk:'REFEED', title:'EASY RUN + REFEED', body:`
4 mi easy. Z2.

CHECKPOINT (END BLOCK 2):
9 to 11 lb down. Waist down 1.5 to 2 inches.
Lifts probably hit lifetime highs in last week's push. If they didn't, you held them through 8 weeks of a deficit, which is its own win.
Long run feels controlled at 7 miles. Photos look noticeably different against week 1.

REFEED DAY:
2150 / 135P / 280C / 55F
Same as Wk 4. Extra carbs at dinner.
`},

// WEEK 9 (7/26 - 8/1)

{ date:'2026-07-26', wd:'Sun', wk:9, blk:'B3', title:'RIDE + UPPER A', body:`
80 min Z2 + 6x1 min Z4 w/ 2 min easy between.
Then Upper A in your tracker. Volume and intensity both up.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-27', wd:'Mon', wk:9, blk:'B3', title:'LOWER A', body:`
Lower A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-28', wd:'Tue', wk:9, blk:'B3', title:'RUN', body:`
5 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-29', wd:'Wed', wk:9, blk:'B3', title:'UPPER B', body:`
Upper B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-30', wd:'Thu', wk:9, blk:'B3', title:'SWIM', body:`
45 min with intervals.
4x50 drill, 10x100 steady, 4x50 hard, 4x50 easy.

1650 / 135P / 155C / 55F
`},

{ date:'2026-07-31', wd:'Fri', wk:9, blk:'B3', title:'LOWER B', body:`
Lower B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-01', wd:'Sat', wk:9, blk:'B3', title:'LONG RUN', body:`
7 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

// WEEK 10 PEAK (8/2 - 8/8)

{ date:'2026-08-02', wd:'Sun', wk:10, blk:'B3', title:'RIDE + UPPER A', body:`
90 min Z2 ride.
Then Upper A in your tracker. Peak strength week.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-03', wd:'Mon', wk:10, blk:'B3', title:'LOWER A', body:`
Lower A in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-04', wd:'Tue', wk:10, blk:'B3', title:'TEMPO RUN', body:`
5 mi: 1.5 mi easy, 2 mi tempo (comfortably hard), 1.5 mi easy.
Tempo pace is what you could hold for an hour.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-05', wd:'Wed', wk:10, blk:'B3', title:'UPPER B', body:`
Upper B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-06', wd:'Thu', wk:10, blk:'B3', title:'SWIM', body:`
45 min aerobic.
4x50 drill, 12x100 steady, 4x50 easy.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-07', wd:'Fri', wk:10, blk:'B3', title:'LOWER B', body:`
Lower B in your tracker.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-08', wd:'Sat', wk:10, blk:'B3', title:'LONG RUN', body:`
8 mi easy. Z2.
Furthest run of the plan. Pace easy, just cover the distance.

CHECKPOINT:
11 to 12 lb down. Waist down 2 to 2.5 inches.
People are noticing. Maybe a few comments at the internship.
The mirror shows it. Photos against week 1 are night and day.
Lifts at or near lifetime bests despite the cut. One more week.

1650 / 135P / 155C / 55F
`},

// WEEK 11 TAPER + FINISH (8/9 - 8/15)

{ date:'2026-08-09', wd:'Sun', wk:11, blk:'TAPER', title:'RIDE + UPPER A (LIGHT)', body:`
60 min Z2 ride.
Upper A in your tracker, 70 percent loads.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-10', wd:'Mon', wk:11, blk:'TAPER', title:'LOWER A (LIGHT)', body:`
Lower A in your tracker, 70 percent loads.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-11', wd:'Tue', wk:11, blk:'TAPER', title:'RUN', body:`
4 mi easy. Z2.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-12', wd:'Wed', wk:11, blk:'TAPER', title:'UPPER B (LIGHT)', body:`
Upper B in your tracker, 70 percent loads.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-13', wd:'Thu', wk:11, blk:'TAPER', title:'SWIM (EASY)', body:`
30 min easy swim.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-14', wd:'Fri', wk:11, blk:'TAPER', title:'LOWER B (LIGHT)', body:`
Lower B in your tracker, 70 percent loads.

1650 / 135P / 155C / 55F
`},

{ date:'2026-08-15', wd:'Sat', wk:11, blk:'FINISH', title:'FINAL RUN + MEASUREMENTS', body:`
5 mi easy. Z2.

FINAL CHECKPOINT:
About 12 lb down. Around 136 on the scale.
Waist down 2.5 to 3 inches against day one.
Trap DL working at 185, up 60 pounds from the May baseline.
Long run capacity doubled, 4 mi to 8 mi.

Final photos and measurements today. Same clothes, same light as week 1.

From here: keep eating at 1650 through fall, hit 130 by Thanksgiving. Block 4 starts whenever you decide.

1650 / 135P / 155C / 55F
`},

];
