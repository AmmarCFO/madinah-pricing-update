
export interface PricingRow {
  unit: string;
  type: string;
  dateRange: string;
  demandTier: string;
  tierLabel: string;
  days: number;
  currentPrice: number;
  newPrice: number;
  increment: number;
  revenueAdd: number;
}

export const PRICING_DATA: PricingRow[] = [
  { unit: "Marsam's Studio", type: "Studio", dateRange: "May 11 to 16", demandTier: "Early arrivals", tierLabel: "EARLY", days: 6, currentPrice: 178, newPrice: 240, increment: 62, revenueAdd: 372 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "May 17 to 20", demandTier: "Pre-Hajj wave", tierLabel: "WAVE", days: 4, currentPrice: 178, newPrice: 350, increment: 172, revenueAdd: 688 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "May 21 to 23", demandTier: "Pre-Hajj surge (PEAK 1)", tierLabel: "PEAK 1", days: 3, currentPrice: 179, newPrice: 480, increment: 301, revenueAdd: 903 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "May 24 to 25", demandTier: "Transition to Makkah", tierLabel: "TRANS", days: 2, currentPrice: 195, newPrice: 420, increment: 225, revenueAdd: 450 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "May 26 to 27", demandTier: "Arafah and Eid (dip)", tierLabel: "DIP", days: 2, currentPrice: 224, newPrice: 320, increment: 96, revenueAdd: 191 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "May 28 to 29", demandTier: "Early returns from Makkah", tierLabel: "RETURN", days: 2, currentPrice: 209, newPrice: 400, increment: 191, revenueAdd: 382 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "May 30 to Jun 2", demandTier: "Post-Hajj return wave (PEAK 2)", tierLabel: "PEAK 2", days: 4, currentPrice: 184, newPrice: 450, increment: 266, revenueAdd: 1064 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "Jun 3 to 7", demandTier: "Post-Hajj sustained", tierLabel: "SUST", days: 5, currentPrice: 178, newPrice: 380, increment: 202, revenueAdd: 1010 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "Jun 8 to 15", demandTier: "Tapering", tierLabel: "TAPER", days: 8, currentPrice: 180, newPrice: 270, increment: 90, revenueAdd: 720 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "Jun 16 to 30", demandTier: "Summer Umrah", tierLabel: "SUMMER", days: 15, currentPrice: 180, newPrice: 220, increment: 40, revenueAdd: 600 },
  { unit: "Marsam's Studio", type: "Studio", dateRange: "Jul 1 to 11", demandTier: "Summer continuation", tierLabel: "SUMMER", days: 11, currentPrice: 188, newPrice: 220, increment: 32, revenueAdd: 352 },
  
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "May 11 to 16", demandTier: "Early arrivals", tierLabel: "EARLY", days: 6, currentPrice: 145, newPrice: 240, increment: 95, revenueAdd: 570 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "May 17 to 20", demandTier: "Pre-Hajj wave", tierLabel: "WAVE", days: 4, currentPrice: 145, newPrice: 350, increment: 205, revenueAdd: 820 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "May 21 to 23", demandTier: "Pre-Hajj surge (PEAK 1)", tierLabel: "PEAK 1", days: 3, currentPrice: 146, newPrice: 480, increment: 334, revenueAdd: 1003 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "May 24 to 25", demandTier: "Transition to Makkah", tierLabel: "TRANS", days: 2, currentPrice: 157, newPrice: 420, increment: 263, revenueAdd: 526 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "May 26 to 27", demandTier: "Arafah and Eid (dip)", tierLabel: "DIP", days: 2, currentPrice: 182, newPrice: 320, increment: 138, revenueAdd: 275 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "May 28 to 29", demandTier: "Early returns from Makkah", tierLabel: "RETURN", days: 2, currentPrice: 170, newPrice: 400, increment: 230, revenueAdd: 459 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "May 30 to Jun 2", demandTier: "Post-Hajj return wave (PEAK 2)", tierLabel: "PEAK 2", days: 4, currentPrice: 152, newPrice: 450, increment: 298, revenueAdd: 1192 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "Jun 3 to 7", demandTier: "Post-Hajj sustained", tierLabel: "SUST", days: 5, currentPrice: 145, newPrice: 380, increment: 235, revenueAdd: 1175 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "Jun 8 to 15", demandTier: "Tapering", tierLabel: "TAPER", days: 8, currentPrice: 146, newPrice: 270, increment: 124, revenueAdd: 992 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "Jun 16 to 30", demandTier: "Summer Umrah", tierLabel: "SUMMER", days: 15, currentPrice: 146, newPrice: 220, increment: 74, revenueAdd: 1110 },
  { unit: "Maisoon's Studio", type: "Studio", dateRange: "Jul 1 to 11", demandTier: "Summer continuation", tierLabel: "SUMMER", days: 11, currentPrice: 152, newPrice: 220, increment: 68, revenueAdd: 748 },

  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "May 11 to 16", demandTier: "Early arrivals", tierLabel: "EARLY", days: 6, currentPrice: 157, newPrice: 240, increment: 83, revenueAdd: 498 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "May 17 to 20", demandTier: "Pre-Hajj wave", tierLabel: "WAVE", days: 4, currentPrice: 157, newPrice: 350, increment: 193, revenueAdd: 772 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "May 21 to 23", demandTier: "Pre-Hajj surge (PEAK 1)", tierLabel: "PEAK 1", days: 3, currentPrice: 157, newPrice: 480, increment: 323, revenueAdd: 969 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "May 24 to 25", demandTier: "Transition to Makkah", tierLabel: "TRANS", days: 2, currentPrice: 173, newPrice: 420, increment: 247, revenueAdd: 494 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "May 26 to 27", demandTier: "Arafah and Eid (dip)", tierLabel: "DIP", days: 2, currentPrice: 198, newPrice: 320, increment: 122, revenueAdd: 245 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "May 28 to 29", demandTier: "Early returns from Makkah", tierLabel: "RETURN", days: 2, currentPrice: 184, newPrice: 400, increment: 216, revenueAdd: 431 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "May 30 to Jun 2", demandTier: "Post-Hajj return wave (PEAK 2)", tierLabel: "PEAK 2", days: 4, currentPrice: 159, newPrice: 450, increment: 291, revenueAdd: 1164 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "Jun 3 to 7", demandTier: "Post-Hajj sustained", tierLabel: "SUST", days: 5, currentPrice: 157, newPrice: 380, increment: 223, revenueAdd: 1115 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "Jun 8 to 15", demandTier: "Tapering", tierLabel: "TAPER", days: 8, currentPrice: 158, newPrice: 270, increment: 112, revenueAdd: 896 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "Jun 16 to 30", demandTier: "Summer Umrah", tierLabel: "SUMMER", days: 15, currentPrice: 159, newPrice: 220, increment: 61, revenueAdd: 915 },
  { unit: "A. Al Turki's Studio", type: "Studio", dateRange: "Jul 1 to 11", demandTier: "Summer continuation", tierLabel: "SUMMER", days: 11, currentPrice: 167, newPrice: 220, increment: 53, revenueAdd: 583 },

  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "May 11 to 16", demandTier: "Early arrivals", tierLabel: "EARLY", days: 6, currentPrice: 191, newPrice: 320, increment: 129, revenueAdd: 774 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "May 17 to 20", demandTier: "Pre-Hajj wave", tierLabel: "WAVE", days: 4, currentPrice: 191, newPrice: 475, increment: 284, revenueAdd: 1136 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "May 21 to 23", demandTier: "Pre-Hajj surge (PEAK 1)", tierLabel: "PEAK 1", days: 3, currentPrice: 191, newPrice: 650, increment: 459, revenueAdd: 1377 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "May 24 to 25", demandTier: "Transition to Makkah", tierLabel: "TRANS", days: 2, currentPrice: 200, newPrice: 570, increment: 370, revenueAdd: 739 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "May 26 to 27", demandTier: "Arafah and Eid (dip)", tierLabel: "DIP", days: 2, currentPrice: 215, newPrice: 420, increment: 205, revenueAdd: 410 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "May 28 to 29", demandTier: "Early returns from Makkah", tierLabel: "RETURN", days: 2, currentPrice: 218, newPrice: 535, increment: 317, revenueAdd: 634 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "May 30 to Jun 2", demandTier: "Post-Hajj return wave (PEAK 2)", tierLabel: "PEAK 2", days: 4, currentPrice: 191, newPrice: 610, increment: 419, revenueAdd: 1676 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "Jun 3 to 7", demandTier: "Post-Hajj sustained", tierLabel: "SUST", days: 5, currentPrice: 191, newPrice: 510, increment: 319, revenueAdd: 1595 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "Jun 8 to 15", demandTier: "Tapering", tierLabel: "TAPER", days: 8, currentPrice: 192, newPrice: 360, increment: 168, revenueAdd: 1344 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "Jun 16 to 30", demandTier: "Summer Umrah", tierLabel: "SUMMER", days: 15, currentPrice: 193, newPrice: 295, increment: 102, revenueAdd: 1530 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", dateRange: "Jul 1 to 11", demandTier: "Summer continuation", tierLabel: "SUMMER", days: 11, currentPrice: 199, newPrice: 295, increment: 96, revenueAdd: 1056 },

  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "May 11 to 16", demandTier: "Early arrivals", tierLabel: "EARLY", days: 6, currentPrice: 189, newPrice: 470, increment: 281, revenueAdd: 1686 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "May 17 to 20", demandTier: "Pre-Hajj wave", tierLabel: "WAVE", days: 4, currentPrice: 189, newPrice: 700, increment: 511, revenueAdd: 2044 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "May 21 to 23", demandTier: "Pre-Hajj surge (PEAK 1)", tierLabel: "PEAK 1", days: 3, currentPrice: 191, newPrice: 950, increment: 759, revenueAdd: 2277 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "May 24 to 25", demandTier: "Transition to Makkah", tierLabel: "TRANS", days: 2, currentPrice: 207, newPrice: 830, increment: 623, revenueAdd: 1246 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "May 26 to 27", demandTier: "Arafah and Eid (dip)", tierLabel: "DIP", days: 2, currentPrice: 238, newPrice: 620, increment: 382, revenueAdd: 763 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "May 28 to 29", demandTier: "Early returns from Makkah", tierLabel: "RETURN", days: 2, currentPrice: 224, newPrice: 780, increment: 556, revenueAdd: 1113 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "May 30 to Jun 2", demandTier: "Post-Hajj return wave (PEAK 2)", tierLabel: "PEAK 2", days: 4, currentPrice: 197, newPrice: 890, increment: 693, revenueAdd: 2772 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "Jun 3 to 7", demandTier: "Post-Hajj sustained", tierLabel: "SUST", days: 5, currentPrice: 189, newPrice: 740, increment: 551, revenueAdd: 2755 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "Jun 8 to 15", demandTier: "Tapering", tierLabel: "TAPER", days: 8, currentPrice: 189, newPrice: 530, increment: 341, revenueAdd: 2728 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "Jun 16 to 30", demandTier: "Summer Umrah", tierLabel: "SUMMER", days: 15, currentPrice: 191, newPrice: 430, increment: 239, revenueAdd: 3585 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", dateRange: "Jul 1 to 11", demandTier: "Summer continuation", tierLabel: "SUMMER", days: 11, currentPrice: 198, newPrice: 430, increment: 232, revenueAdd: 2552 },

  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "May 11 to 16", demandTier: "Early arrivals", tierLabel: "EARLY", days: 6, currentPrice: 294, newPrice: 640, increment: 346, revenueAdd: 2076 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "May 17 to 20", demandTier: "Pre-Hajj wave", tierLabel: "WAVE", days: 4, currentPrice: 294, newPrice: 960, increment: 666, revenueAdd: 2664 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "May 21 to 23", demandTier: "Pre-Hajj surge (PEAK 1)", tierLabel: "PEAK 1", days: 3, currentPrice: 297, newPrice: 1300, increment: 1003, revenueAdd: 3009 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "May 24 to 25", demandTier: "Transition to Makkah", tierLabel: "TRANS", days: 2, currentPrice: 328, newPrice: 1140, increment: 812, revenueAdd: 1623 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "May 26 to 27", demandTier: "Arafah and Eid (dip)", tierLabel: "DIP", days: 2, currentPrice: 374, newPrice: 850, increment: 476, revenueAdd: 953 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "May 28 to 29", demandTier: "Early returns from Makkah", tierLabel: "RETURN", days: 2, currentPrice: 349, newPrice: 1070, increment: 721, revenueAdd: 1442 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "May 30 to Jun 2", demandTier: "Post-Hajj return wave (PEAK 2)", tierLabel: "PEAK 2", days: 4, currentPrice: 298, newPrice: 1220, increment: 922, revenueAdd: 3688 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "Jun 3 to 7", demandTier: "Post-Hajj sustained", tierLabel: "SUST", days: 5, currentPrice: 294, newPrice: 1010, increment: 716, revenueAdd: 3580 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "Jun 8 to 15", demandTier: "Tapering", tierLabel: "TAPER", days: 8, currentPrice: 294, newPrice: 720, increment: 426, revenueAdd: 3408 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "Jun 16 to 30", demandTier: "Summer Umrah", tierLabel: "SUMMER", days: 15, currentPrice: 296, newPrice: 580, increment: 284, revenueAdd: 4260 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", dateRange: "Jul 1 to 11", demandTier: "Summer continuation", tierLabel: "SUMMER", days: 11, currentPrice: 320, newPrice: 580, increment: 260, revenueAdd: 2860 },

  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "May 11 to 16", demandTier: "Early arrivals", tierLabel: "EARLY", days: 6, currentPrice: 283, newPrice: 640, increment: 357, revenueAdd: 2142 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "May 17 to 20", demandTier: "Pre-Hajj wave", tierLabel: "WAVE", days: 4, currentPrice: 283, newPrice: 960, increment: 677, revenueAdd: 2708 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "May 21 to 23", demandTier: "Pre-Hajj surge (PEAK 1)", tierLabel: "PEAK 1", days: 3, currentPrice: 290, newPrice: 1300, increment: 1010, revenueAdd: 3031 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "May 24 to 25", demandTier: "Transition to Makkah", tierLabel: "TRANS", days: 2, currentPrice: 318, newPrice: 1140, increment: 822, revenueAdd: 1645 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "May 26 to 27", demandTier: "Arafah and Eid (dip)", tierLabel: "DIP", days: 2, currentPrice: 361, newPrice: 850, increment: 489, revenueAdd: 978 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "May 28 to 29", demandTier: "Early returns from Makkah", tierLabel: "RETURN", days: 2, currentPrice: 337, newPrice: 1070, increment: 733, revenueAdd: 1466 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "May 30 to Jun 2", demandTier: "Post-Hajj return wave (PEAK 2)", tierLabel: "PEAK 2", days: 4, currentPrice: 292, newPrice: 1220, increment: 928, revenueAdd: 3712 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "Jun 3 to 7", demandTier: "Post-Hajj sustained", tierLabel: "SUST", days: 5, currentPrice: 283, newPrice: 1010, increment: 727, revenueAdd: 3635 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "Jun 8 to 15", demandTier: "Tapering", tierLabel: "TAPER", days: 8, currentPrice: 283, newPrice: 720, increment: 437, revenueAdd: 3496 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "Jun 16 to 30", demandTier: "Summer Umrah", tierLabel: "SUMMER", days: 15, currentPrice: 286, newPrice: 580, increment: 294, revenueAdd: 4410 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", dateRange: "Jul 1 to 11", demandTier: "Summer continuation", tierLabel: "SUMMER", days: 11, currentPrice: 311, newPrice: 580, increment: 269, revenueAdd: 2959 },

  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "May 11 to 16", demandTier: "Early arrivals", tierLabel: "EARLY", days: 6, currentPrice: 261, newPrice: 640, increment: 379, revenueAdd: 2274 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "May 17 to 20", demandTier: "Pre-Hajj wave", tierLabel: "WAVE", days: 4, currentPrice: 261, newPrice: 960, increment: 699, revenueAdd: 2796 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "May 21 to 23", demandTier: "Pre-Hajj surge (PEAK 1)", tierLabel: "PEAK 1", days: 3, currentPrice: 261, newPrice: 1300, increment: 1039, revenueAdd: 3117 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "May 24 to 25", demandTier: "Transition to Makkah", tierLabel: "TRANS", days: 2, currentPrice: 292, newPrice: 1140, increment: 848, revenueAdd: 1695 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "May 26 to 27", demandTier: "Arafah and Eid (dip)", tierLabel: "DIP", days: 2, currentPrice: 332, newPrice: 850, increment: 518, revenueAdd: 1035 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "May 28 to 29", demandTier: "Early returns from Makkah", tierLabel: "RETURN", days: 2, currentPrice: 309, newPrice: 1070, increment: 761, revenueAdd: 1522 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "May 30 to Jun 2", demandTier: "Post-Hajj return wave (PEAK 2)", tierLabel: "PEAK 2", days: 4, currentPrice: 264, newPrice: 1220, increment: 956, revenueAdd: 3824 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "Jun 3 to 7", demandTier: "Post-Hajj sustained", tierLabel: "SUST", days: 5, currentPrice: 261, newPrice: 1010, increment: 749, revenueAdd: 3745 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "Jun 8 to 15", demandTier: "Tapering", tierLabel: "TAPER", days: 8, currentPrice: 261, newPrice: 720, increment: 459, revenueAdd: 3672 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "Jun 16 to 30", demandTier: "Summer Umrah", tierLabel: "SUMMER", days: 15, currentPrice: 263, newPrice: 580, increment: 317, revenueAdd: 4755 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", dateRange: "Jul 1 to 11", demandTier: "Summer continuation", tierLabel: "SUMMER", days: 11, currentPrice: 286, newPrice: 580, increment: 294, revenueAdd: 3234 },
];

export const UNIT_TOTALS = [
  { unit: "Marsam's Studio", type: "Studio", oldAvg: 184, newAvg: 293, revAdd: 6732 },
  { unit: "Maisoon's Studio", type: "Studio", oldAvg: 150, newAvg: 293, revAdd: 8870 },
  { unit: "A. Al Turki's Studio", type: "Studio", oldAvg: 162, newAvg: 293, revAdd: 8082 },
  { unit: "Maisoon's 1BR", type: "1 Bedroom", oldAvg: 195, newAvg: 393, revAdd: 12271 },
  { unit: "Marsam's 2BR", type: "2 Bedroom", oldAvg: 195, newAvg: 574, revAdd: 23521 },
  { unit: "Marsam's 3BR", type: "3 Bedroom", oldAvg: 305, newAvg: 782, revAdd: 29563 },
  { unit: "Maisoon's 3BR", type: "3 Bedroom", oldAvg: 295, newAvg: 782, revAdd: 30182 },
  { unit: "A. Al Turki's 3BR", type: "3 Bedroom", oldAvg: 271, newAvg: 782, revAdd: 31669 },
];

export const PORTFOLIO_TOTAL = {
  unit: "PORTFOLIO TOTAL",
  unitsCount: 8,
  nights: 62,
  avgOld: 220,
  avgNew: 524,
  increment: 304,
  totalRevAdd: 150890
};
