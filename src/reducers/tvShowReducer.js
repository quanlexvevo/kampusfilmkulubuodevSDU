// src/reducers/tvShowReducer.js

/*
  PDF'te belirtilen tüm state eylemlerini  ve 
  pagination için gereken (SET_PAGE) eylemi tanımlıyoruz.
*/
export const ACTIONS = {
  FETCH_INIT: 'FETCH_INIT',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  FETCH_FAILURE: 'FETCH_FAILURE',
  SET_QUERY: 'SET_QUERY',
  SET_FILTERS: 'SET_FILTERS', // Henüz kullanılmıyor, ancak istendi 
  SET_WATCHLIST: 'SET_WATCHLIST',
  SET_PAGE: 'SET_PAGE', // Pagination için mantıksal olarak gerekli
  ADD_WATCHLIST: 'ADD_WATCHLIST',
  REMOVE_WATCHLIST: 'REMOVE_WATCHLIST',
  CLEAR_WATCHLIST: 'CLEAR_WATCHLIST',
};

// Sayfa başına 6 dizi gösterilecek 
const PAGE_SIZE = 6;

export const initialState = {
  isLoading: true,
  isError: false,
  data: [], // API'den gelen ham veri
  query: 'friends', // Açılışta varsayılan sorgu [cite: 30]
  watchlist: [],
  filters: {
    genre: '',
    language: '',
    rating: 0,
  },
  currentPage: 1,
  totalPages: 0,
};

export function tvShowReducer(state, action) {
  switch (action.type) {
    case ACTIONS.FETCH_INIT:
      return {
        ...state,
        isLoading: true,
        isError: false,
      };
    case ACTIONS.FETCH_SUCCESS:
      const totalShows = action.payload.length;
      const totalPages = Math.ceil(totalShows / PAGE_SIZE);
      return {
        ...state,
        isLoading: false,
        data: action.payload,
        totalPages: totalPages,
        currentPage: 1, // Yeni aramada sayfayı başa sar
      };
    case ACTIONS.FETCH_FAILURE:
      return {
        ...state,
        isLoading: false,
        isError: true,
      };
    case ACTIONS.SET_QUERY:
      return {
        ...state,
        query: action.payload,
      };
    case ACTIONS.SET_PAGE:
      return {
        ...state,
        currentPage: action.payload,
      };
    case ACTIONS.ADD_WATCHLIST:
      // Eğer dizi zaten listede yoksa ekle
      if (state.watchlist.find((show) => show.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        watchlist: [...state.watchlist, action.payload],
      };
    case ACTIONS.REMOVE_WATCHLIST:
      return {
        ...state,
        watchlist: state.watchlist.filter(
          (show) => show.id !== action.payload.id
        ),
      };
    case ACTIONS.CLEAR_WATCHLIST:
      return {
        ...state,
        watchlist: [],
      };
    // SET_FILTERS vb. dökümanda istenen diğer eylemler buraya eklenebilir 
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}