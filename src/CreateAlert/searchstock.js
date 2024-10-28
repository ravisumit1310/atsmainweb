import * as React from 'react';
import { styled, alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import { useSearchStocksMutation } from '../redux/searchBox'; // Update import path if needed
import { CardContent, Grid, Typography } from '@mui/material';
import { ArrowDownward, ArrowUpward } from '@mui/icons-material';
import { setTokenID } from '../reduxslices/tokenSlices';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

const debounce = (func, delay) => {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
};

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(3),
        width: '350px',
    },
    boxShadow: '0 3px 5px rgba(0, 0, 0, 0.2)',
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
        [theme.breakpoints.up('md')]: {
            width: '270px',
        },
    },
}));

export default function AlertSearch({ onStockSelect, handleOpen }) {
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [inputValue, setInputValue] = React.useState('');
    const [stocks, setStocks] = React.useState([]);
    const [socket, setSocket] = React.useState(null);
    const [wsData, setWsData] = React.useState([]);
    const [searchValueTicker, setSearchValueTicker] = React.useState([]);
    const [searchStocks, { data: stockdata, error, isLoading }] = useSearchStocksMutation();
    const intraday = (stockdata && stockdata['stockSearch']) || [];

    React.useEffect(() => {
        const ws = new WebSocket('wss://neuronsoft.in/ws/watchlist/companyInfo/');

        ws.onopen = () => {
            console.log('WebSocket connection opened.');
            searchValueTicker.forEach((tokenID) => {
                const message = JSON.stringify({
                    event: 'deleteTicker',
                    token: tokenID,
                });
                ws.send(message);
                console.log(`Sent tokenID ${tokenID} to WebSocket.`);
            });
        };

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            setWsData((prevData) => {
                const updatedData = prevData.filter(
                    (item) => item.tokenID !== data.tokenID
                );
                updatedData.push(data);
                return updatedData;
            });
        };

        ws.onclose = () => console.log('WebSocket connection closed.');
        ws.onerror = (error) => console.log('WebSocket error:', error);

        setSocket(ws);

        return () => {
            ws.close();
        };
    }, []);

    const combinedStocks = intraday.map((stock) => {
        const updatedStock = wsData.find((data) => data.tokenID === stock.tokenID);
        return updatedStock ? { ...stock, ...updatedStock } : stock;
    });

    const debouncedSearchStocks = React.useCallback(
        debounce((query) => {
            if (query) {
                searchStocks(query);
            }
        }, 300),
        [searchStocks]
    );

    const handleInputChange = React.useCallback(
        (e) => {
            const newValue = e.target.value.toUpperCase();
            setInputValue(newValue);

            if (newValue) {
                debouncedSearchStocks(newValue);
            } else {
                setInputValue('');
                searchStocks('');
            }
        },
        [debouncedSearchStocks, searchStocks]
    );

    React.useEffect(() => {
        if (intraday.length > 0 && socket) {
            const tokens = intraday.map((item) => item.tokenID);
            setSearchValueTicker((prev) => {
                if (JSON.stringify(prev) !== JSON.stringify(tokens)) {
                    tokens.forEach((tokenID) => {
                        const message = JSON.stringify({
                            event: 'addTicker',
                            token: tokenID,
                        });
                        sendMessageOnOpen(socket, message);
                    });
                }
                return tokens;
            });
        }
    }, [intraday, socket]);

    const sendMessageOnOpen = React.useCallback((ws, message) => {
        if (ws.readyState === WebSocket.OPEN) {
            ws.send(message);
        } else {
            setTimeout(() => sendMessageOnOpen(ws, message), 100);
        }
    }, []);

    const handleStockSelect = (companyName, tokenID) => {
        console.log('Selected Stock', companyName, tokenID);
        if (onStockSelect) {
            onStockSelect({ companyName, tokenID }); // Pass selected stock back to parent
        }
        setInputValue(''); // Clear input after selection
        // Navigate if on the main page, otherwise handle modal
        if (location.pathname === '/') {
            navigate(`/companyPage/${companyName}`);
        } else {
            // If modal is needed, implement modal handling here
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ flexGrow: 1, display: 'grid', width: 'auto', marginTop: '30px' }}>
                <Search sx={{ borderRadius: '15px' }}>
                    <SearchIcon />
                    <StyledInputBase
                        placeholder="Search for Stock Mutualfunds & more"
                        inputProps={{ 'aria-label': 'search' }}
                        value={inputValue}
                        onChange={handleInputChange}
                    />
                </Search>

                {isLoading && <Typography>Loading...</Typography>}
                {error && <Typography color="error">Error fetching data</Typography>}
                {intraday.length > 0 && (
                    <Box sx={{ width: '342px', height: '263px', marginTop: '50px', backgroundColor: '#fff' }}>
                        <Grid container>
                            {intraday.map((stock) => (
                                <Grid item xs={12} key={stock.tokenID}>
                                    <CardContent sx={{ width: '294px', margin: 'auto', position: 'relative' }}>
                                        <div
                                            onClick={() => handleStockSelect(stock.ticker_code, stock.tokenID)} // Handle stock selection
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <Typography variant="h6">{stock.ticker_code} {stock.exchange}</Typography>
                                            <Typography>{stock.LTP}</Typography>
                                        </div>
                                    </CardContent>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                )}
            </Box>
        </div>
    );
}

