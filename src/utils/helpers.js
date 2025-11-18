export const formatNumber = (num) => {
  return num.toLocaleString();
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getSortIcon = (field, sortBy, sortOrder) => {
  if (sortBy !== field) return ' ↕️';
  return sortOrder === 'asc' ? ' ↑' : ' ↓';
};
