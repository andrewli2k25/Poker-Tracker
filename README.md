# Poker Tracker

A mobile poker hand tracking app built with React Native and Expo, designed for easy use during live poker sessions.

## Features

- **Quick Hand Entry**: Fast card selection and position tracking optimized for table use
- **Action Tracking**: Record actions by street (preflop, flop, turn, river)
- **Draft Mode**: Save partial hands during play, complete later
- **Hand History**: View and manage all recorded hands
- **Export Functionality**: Export hands as structured text for AI analysis
- **Table-Optimized UI**: Large touch targets and minimal scrolling for poker room use

## Screenshots

### Hand Entry Screen
- Visual card selector with suit colors
- Position selection (UTG, MP, CO, BTN, SB, BB)
- Action buttons (Fold, Check, Call, Bet, Raise, All-In)
- Stack and pot tracking

### Hand History
- Complete hand records with timestamps
- Draft vs completed hand indicators
- Export functionality for sharing/analysis
- Delete hands with long press

## Getting Started

### Prerequisites
- Node.js (v18 or newer)
- npm or yarn
- Expo CLI
- iOS device with Expo Go app (for testing)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/[your-username]/poker-tracker.git
cd poker-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Scan the QR code with Expo Go app on your iOS device

## Usage

### Recording a Hand

1. **Select Cards**: Tap cards to select your hole cards
2. **Choose Position**: Select your table position
3. **Enter Stack Info**: Input starting stack and pot size
4. **Track Actions**: Record actions by street using action buttons
5. **Save**: Use "Save Draft" for quick saves or "Save Hand" for complete records

### Viewing History

1. Switch to "History" tab
2. View all recorded hands sorted by date
3. Long press any hand to delete
4. Tap "Export" to share hand history

### Export Format

Hands are exported in a structured text format suitable for AI analysis:

```
Hand #[ID]
Date: [Date] [Time]
Position: [Position]
Hole Cards: [Cards]
Starting Stack: $[Amount]
Actions:
  preflop: [action] $[amount]
  flop: [action] $[amount]
Board: [Board Cards]
Pot Size: $[Amount]
Result: [WIN/LOSS/CHOP] (+$[Amount])
Notes: [Notes]
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ActionButton.tsx
│   ├── CardSelector.tsx
│   └── PositionSelector.tsx
├── screens/            # Main app screens
│   ├── HandEntryScreen.tsx
│   └── HandHistoryScreen.tsx
├── types/              # TypeScript type definitions
│   └── index.ts
└── utils/              # Utility functions
    ├── cards.ts
    └── storage.ts
```

## Technology Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and toolchain
- **TypeScript**: Type safety and better development experience
- **AsyncStorage**: Local data persistence
- **React Native Vector Icons**: UI icons

## Design Philosophy

Inspired by the Fastroll poker app, this tracker prioritizes:
- **Speed**: Quick data entry during live play
- **Simplicity**: Intuitive interface requiring minimal learning
- **Accessibility**: Large touch targets for poker room lighting conditions
- **Flexibility**: Draft mode for partial tracking, complete later

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Roadmap

Future enhancements may include:
- [ ] Session tracking and management
- [ ] Advanced statistics and analytics
- [ ] Cloud sync capabilities
- [ ] Tournament tracking
- [ ] Hand replayer visualization
- [ ] Integration with poker analysis tools

## Support

If you encounter any issues or have feature requests, please open an issue on GitHub.