import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#09111F',
  },
  screen: {
    flex: 1,
    backgroundColor: '#09111F',
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 36,
  },
  header: {
    marginBottom: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#F5F7FB',
    letterSpacing: 0.3,
  },
  overline: {
    color: '#F4B860',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  subtitle: {
    color: '#9AAECC',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 20,
  },
  emptyCard: {
    backgroundColor: '#13233A',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#233754',
    padding: 24,
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    color: '#9AAECC',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  emptyTitle: {
    color: '#F5F7FB',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptyText: {
    color: '#9AAECC',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
});

export default styles;
