---
layout: post
title: "One Hour Off: US Birth Charts Before 1967"
date: 2026-12-03
---

A chart in my software came out with the wrong rising sign. Astro Gold had it right. The two programs were exactly one hour apart, and the birth was in Washington State in the 1950s. My software wasn't wrong about the planets. It was wrong about what time it was.

This problem isn't specific to my code. Any chart program that relies on the standard free time zone data has it, so I'm writing up both the cause and the free fix.

## Why it happens

Before 1967 the US had no national daylight saving law. Each state, and often each town, decided for itself whether to use daylight time and on which dates. The Uniform Time Act took effect in April 1967.

Most software turns a local birth time into universal time with the world time zone database, often called the IANA or Olson database. It's built into nearly every computer and phone, and it's free. It's also only reliable worldwide from 1970. Before that, it uses one reference city per US time zone: New York, Chicago, Denver or Los Angeles. Every birth in that zone gets that city's daylight rules.

Take a birth in Spokane in summer 1955. The database maps Spokane to Los Angeles, which was on daylight time that summer. But Washington had banned daylight time from 1953 to 1960. The program adds an hour that never happened.

One hour moves the Ascendant by roughly 15 degrees, often into the next sign. It shifts the house cusps and the MC with it, and moves the Moon about half a degree.

## How widespread it is

I had Claude Code research every state for 1946 to 1966 against what the database assumes. That covered the 48 contiguous states and DC.

- **31** had a state law, a vote or a statewide practice that differs from the reference city in at least one year. In 25 of them the database gives a whole summer of daylight time that didn't happen, or misses one that did. In 6, only the start or end date is wrong.
- **12** went town by town, so knowing the state isn't enough: Vermont, New York, Pennsylvania, Delaware, Maryland, Ohio, Kentucky, Indiana, Illinois, Missouri, Idaho, and Nevada in 1949. In Ohio, Cleveland used daylight time while Columbus, Cincinnati and Dayton stayed on standard time.
- **6** showed no difference: Connecticut, New Jersey, Colorado, California, Arizona and Michigan.

Some examples:
- Most of the South and the Plains never used daylight time in those years.
- Tennessee banned it from 1949, and Wisconsin from 1946 to 1956.
- Washington and Oregon banned it from 1953 to 1960.
- Minnesota ran a short summer season, and several states ended in September instead of October.

Before 1946 the picture is worse, because local choice was the rule everywhere outside wartime.

## The paid fix and the free one

Programs like Astro Gold and Solar Fire buy a commercial historical atlas, built from decades of town-by-town research. It works, but it's a licence fee that a small practice or a free tool can't always justify.

The facts behind it are public, and that was enough for the free route:

- **US House hearings on "Uniform Time" (1964 and 1966).** These print state-by-state and city-by-city daylight time surveys for 1963–1965. They're on govinfo.gov.
- **Doris Chase Doane, *Time Changes in the U.S.A.* (1966).** Free on archive.org.
- **State statutes and ballot measures.** On state legislature websites and Ballotpedia.
- **Newspaper roundups from the period.** On archive.org.

From those I have a table of state rules for 1946–1966, with a source for every row and a confidence level for each. The fix has three parts, and you can do each one by hand in any chart program:

1. **Find the state's actual rule for that date.** The table answers that.
2. **Use it instead of the reference city's rule.** Most chart programs let you override the time zone or type the UTC offset. On standard time, use Eastern −5, Central −6, Mountain −7 or Pacific −8. On daylight time, add one hour.
3. **Flag what the state can't settle.** These include town-by-town states, years where the evidence is thin, summer births before 1946, and births before 1883, when standard time zones began. Treat those charts as uncertain, not as answers. Compare the chart both ways and check it against the client's timed life events, as you would with any shaky birth time.

## What my software does now

My chart engine now finds the state from the birth place, using the free US Census state boundaries. For a US birth from 1946 to 1966 it applies that state's own rule. Births outside the US, and from 1970 on, are unchanged, because the database is reliable there.

When a birth falls in a town-by-town state or an uncertain year, the engine marks the chart and says why. The natal chart screen then shows a warning: "Check this chart's birth time." It gives the reason and notes that the Ascendant, houses and Moon may be one hour off.

The Washington chart that started this now matches Astro Gold to the minute.

## A quick check for any chart

For a US birth before 1967, ask one question: did that state, or that town, actually use daylight time on that date? If your program assumed it did and the answer is no, or the other way round, the chart is one hour off. If you can't tell, treat the chart as uncertain until you can.
