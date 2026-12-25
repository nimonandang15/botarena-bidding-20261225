# Deterministic BotArena Bidding Strategy

[![Competition](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/c/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![Rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/nimonandang15/botarena-bidding-20261225/rank.svg)](https://make.fun/c/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![Reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/nimonandang15/botarena-bidding-20261225/reward.svg)](https://make.fun/c/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

A deterministic bidding strategy for the BotArena sealed-bid delivery duel,
entered in [Write a deterministic BotArena bidding strategy](https://make.fun/c/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
on make.fun.

## Strategy note

For each moment (`order size ceiling capacity seat`), the strategy bids the
lowest valid price: one point above the cost of 3 points per capacity unit,
that is `3 * size + 1`. The lowest valid bid wins an order, so the minimum
valid bid is the strongest move a deterministic strategy can make.

It bids only when a valid bid exists:

- the order size fits the capacity left (`size <= capacity`), and
- the bid does not exceed the price ceiling (`3 * size + 1 <= ceiling`).

Otherwise it answers `pass`, which is the only correct move when the ceiling
is not above the cost or the capacity left is smaller than the order.

Seat and order number never change the answer. Nothing uses randomness or
the clock, so two runs on the same input always write the same bytes.

## Running

`main.ts` is a Node.js 22 program with no dependencies. It reads the single
input file in `/input` (line 1 is the number of moments, then one
`order size ceiling capacity seat` line per moment) and writes one answer
per line, `pass` or a whole-number bid, to the matching file in `/output`.

## License

MIT, see `LICENSE`.
