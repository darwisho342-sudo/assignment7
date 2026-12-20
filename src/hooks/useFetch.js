import { useEffect, useReducer } from 'react';

const initialState = { loading: true, error: null, data: null };

function reducer(state, action) {
  switch (action.type) {
    case 'START': return { loading: true, error: null, data: null };
    case 'SUCCESS': return { loading: false, error: null, data: action.data };
    case 'FAILURE': return { loading: false, error: action.error, data: null };
    default: return state;
  }
}

// The caller lists every value used by the request that can change.
export function useFetch(fetchFn, dependencies) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const controller = new AbortController();
    dispatch({ type: 'START' });
    async function run() {
      try {
        const data = await fetchFn(controller.signal);
        if (!controller.signal.aborted) dispatch({ type: 'SUCCESS', data });
      } catch (error) {
        if (!controller.signal.aborted) {
          dispatch({ type: 'FAILURE', error: error.message || 'An error occurred' });
        }
      }
    }
    run();
    return () => controller.abort();
    // The caller supplies the request dependencies, including any captured values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return state;
}

