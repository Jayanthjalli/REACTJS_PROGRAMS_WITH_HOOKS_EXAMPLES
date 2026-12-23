
import './App.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import ReactQueryEx from './ReactQueryEx';
import UseCallBackEx from './UseCallBackEx';

const queryClient = new QueryClient();

function App() {

    return (
        <div className="App">

            <UseCallBackEx />

            <QueryClientProvider client={queryClient}>
                <ReactQueryEx />
            </QueryClientProvider>

        </div>
    );
}

export default App;
