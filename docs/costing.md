# Costing and pricing (internal)

Last updated: 11 Dec 2026. **Replace the rates below with what you actually pay**, then recalculate.

## How cost is calculated

For each dish, using its recipe in `lib/site.ts` (grams per serving):

1. **Ingredients** = Σ (grams ÷ 1000 × rate per kg ÷ usable fraction), then **+10%** for spoilage and trimming.
2. **Packaging**: ₹12 for fruit bowls and sprouts (bowl, lid, spoon, sticker, bag share); ₹15 for hot meals (heat-safe container).
3. **Gas / cooking**: ₹3 for cooked dishes.
4. **Delivery share**: ₹10 per item (petrol for weekend delivery, split across items). Orders with several items cost less per item.

Target: total cost about **50% of price or less**, and price **at or below** Indore cafe and Zomato prices.

## Per-dish cost and profit

| Dish | Ingredients | Packaging | Gas | Delivery | Total cost | Price | Profit | Margin |
|---|---|---|---|---|---|---|---|---|
| Regular Bowl | ₹35 | ₹12 | ₹0 | ₹10 | **₹57** | **₹119** | ₹62 | 52% |
| Premium Bowl | ₹85 | ₹12 | ₹0 | ₹10 | **₹107** | **₹209** | ₹102 | 49% |
| Fruit Chaat | ₹30 | ₹12 | ₹0 | ₹10 | **₹52** | **₹99** | ₹47 | 47% |
| Protein Oats Bowl | ₹81 | ₹15 | ₹3 | ₹10 | **₹109** | **₹199** | ₹90 | 45% |
| Peanut Butter Banana Sandwich | ₹33 | ₹15 | ₹3 | ₹10 | **₹61** | **₹119** | ₹58 | 49% |
| Mixed Sprouts Bowl | ₹13 | ₹12 | ₹0 | ₹10 | **₹35** | **₹99** | ₹64 | 65% |
| Khandwa-Style Egg Bhurji Bowl | ₹35 | ₹15 | ₹3 | ₹10 | **₹63** | **₹129** | ₹66 | 51% |
| Soya Chunks Bowl | ₹20 | ₹15 | ₹3 | ₹10 | **₹48** | **₹109** | ₹61 | 56% |
| Paneer Capsicum Bowl | ₹62 | ₹15 | ₹3 | ₹10 | **₹90** | **₹169** | ₹79 | 47% |
| Black Chickpea Bowl | ₹18 | ₹15 | ₹3 | ₹10 | **₹46** | **₹99** | ₹53 | 54% |

Subscription: 4 Regular Bowls for ₹419 → cost ₹228, profit ₹191 (46%).

## Rates used (Indore, retail, December 2026)

Usable fraction = edible part after peel, seeds and stems.

| Item | Rate | Usable | Item | Rate | Usable |
|---|---|---|---|---|---|
| Papaya | ₹45/kg | 65% | Oats (rolled) | ₹200/kg | 100% |
| Banana | ₹60/kg | 65% | Whole-wheat bread | ₹125/kg | 100% |
| Apple (Shimla) | ₹160/kg | 85% | Moong (whole, dry) | ₹130/kg | 100% |
| Guava | ₹60/kg | 90% | Kala chana (dry) | ₹100/kg | 100% |
| Pomegranate | ₹160/kg | 50% | Soya chunks | ₹150/kg | 100% |
| Kiwi | ₹300/kg | 85% | Mixed seeds | ₹900/kg | 100% |
| Grapes | ₹120/kg | 95% | Almonds | ₹900/kg | 100% |
| Dates | ₹300/kg | 90% | Raisins | ₹400/kg | 100% |
| Lemon (juice) | ₹80/kg | 40% | Peanut butter | ₹450/kg | 100% |
| Onion | ₹30/kg | 90% | Cocoa powder | ₹1,000/kg | 100% |
| Tomato | ₹25/kg | 95% | Dark chocolate | ₹1,300/kg | 100% |
| Cucumber | ₹40/kg | 85% | Spices / masala | ₹400/kg | 100% |
| Capsicum | ₹60/kg | 85% | Toned milk | ₹56/litre | 100% |
| Paneer | ₹420/kg | 100% | Eggs | ₹7 each (₹140/kg) | 100% |
| Ghee | ₹650/kg | 100% | | | |

## Ways to improve profit further

- Buy fruit from the mandi (Choithram / Nirala) instead of retail: often 30–40% cheaper.
- Pomegranate, kiwi and dates are the costliest fruit; use smaller amounts or swap in seasonal fruit when prices rise.
- Buy paneer, ghee, oats, nuts and seeds in bulk packs.
- Encourage multi-item orders: delivery cost per item falls.
