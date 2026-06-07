export const generateDynamicTask = (prefix: string): string => {
  return `${prefix}_Task_${Math.floor(Math.random() * 10000)}`;
};