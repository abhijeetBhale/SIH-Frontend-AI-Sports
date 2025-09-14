// Sample heatmap data for the application

export const heatmapData = {
  // Data for cricket batting performance heatmap
  cricketBatting: {
    title: 'Cricket Batting Performance',
    description: 'Shot placement and effectiveness across the field',
    data: [
      { x: 0, y: 0, value: 12, label: 'Fine Leg' },
      { x: 0, y: 1, value: 8, label: 'Square Leg' },
      { x: 0, y: 2, value: 15, label: 'Mid-wicket' },
      { x: 0, y: 3, value: 6, label: 'Mid-on' },
      { x: 1, y: 0, value: 5, label: 'Third Man' },
      { x: 1, y: 1, value: 18, label: 'Point' },
      { x: 1, y: 2, value: 9, label: 'Cover' },
      { x: 1, y: 3, value: 4, label: 'Mid-off' },
      { x: 2, y: 0, value: 7, label: 'Deep Third Man' },
      { x: 2, y: 1, value: 14, label: 'Deep Point' },
      { x: 2, y: 2, value: 10, label: 'Deep Cover' },
      { x: 2, y: 3, value: 3, label: 'Long-off' },
      { x: 3, y: 0, value: 9, label: 'Deep Fine Leg' },
      { x: 3, y: 1, value: 16, label: 'Deep Square Leg' },
      { x: 3, y: 2, value: 11, label: 'Deep Mid-wicket' },
      { x: 3, y: 3, value: 5, label: 'Long-on' },
    ]
  },
  
  // Data for football player movement heatmap
  footballMovement: {
    title: 'Football Player Movement',
    description: 'Player position and movement density on the field',
    data: [
      { x: 0, y: 0, value: 2, label: 'Own Goal Area' },
      { x: 0, y: 1, value: 5, label: 'Own Penalty Area' },
      { x: 0, y: 2, value: 8, label: 'Own Half Left' },
      { x: 0, y: 3, value: 7, label: 'Own Half Right' },
      { x: 1, y: 0, value: 10, label: 'Middle Left Defense' },
      { x: 1, y: 1, value: 15, label: 'Middle Center Defense' },
      { x: 1, y: 2, value: 12, label: 'Middle Right Defense' },
      { x: 1, y: 3, value: 9, label: 'Middle Far Right' },
      { x: 2, y: 0, value: 14, label: 'Opposition Half Left' },
      { x: 2, y: 1, value: 18, label: 'Opposition Half Center' },
      { x: 2, y: 2, value: 16, label: 'Opposition Half Right' },
      { x: 2, y: 3, value: 11, label: 'Opposition Far Right' },
      { x: 3, y: 0, value: 6, label: 'Opposition Penalty Area Left' },
      { x: 3, y: 1, value: 9, label: 'Opposition Penalty Area Center' },
      { x: 3, y: 2, value: 7, label: 'Opposition Penalty Area Right' },
      { x: 3, y: 3, value: 3, label: 'Opposition Goal Area' },
    ]
  },
  
  // Data for tennis court coverage heatmap
  tennisCoverage: {
    title: 'Tennis Court Coverage',
    description: 'Player movement and ball placement on court',
    data: [
      { x: 0, y: 0, value: 8, label: 'Back Left' },
      { x: 0, y: 1, value: 5, label: 'Back Center' },
      { x: 0, y: 2, value: 7, label: 'Back Right' },
      { x: 1, y: 0, value: 12, label: 'Mid Left' },
      { x: 1, y: 1, value: 9, label: 'Mid Center' },
      { x: 1, y: 2, value: 11, label: 'Mid Right' },
      { x: 2, y: 0, value: 15, label: 'Net Left' },
      { x: 2, y: 1, value: 10, label: 'Net Center' },
      { x: 2, y: 2, value: 14, label: 'Net Right' },
    ]
  },
  
  // Data for athlete improvement over time
  improvementTrend: {
    title: 'Performance Improvement Trend',
    description: 'Athlete performance improvement over 12 weeks',
    data: [
      { week: 1, value: 65 },
      { week: 2, value: 68 },
      { week: 3, value: 67 },
      { week: 4, value: 72 },
      { week: 5, value: 75 },
      { week: 6, value: 74 },
      { week: 7, value: 78 },
      { week: 8, value: 82 },
      { week: 9, value: 85 },
      { week: 10, value: 87 },
      { week: 11, value: 86 },
      { week: 12, value: 90 },
    ]
  }
};

export default heatmapData;