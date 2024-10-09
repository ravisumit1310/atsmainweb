import React, { useEffect } from 'react';
import LandingPage from '../../LandingPage';

import FooterContent from '../../Footer/FooterContent';
import { useLocation } from 'react-router-dom';

import { Box, Grid, Typography, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import './Reports.css';
import { ArrowDownward } from '@mui/icons-material';
import Footer from '../../Footer/Footer';
import { useResearchReportQuery } from '../../redux/sharemarketnews';
const MorningReportsDetails = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { data: reportData } = useResearchReportQuery();
  console.log(
    'report',
    reportData ? reportData.posts[0].morningNote.seo_title : []
  );

  return (
    <div>
      <LandingPage />
      <Box
        style={{
          position: 'relative',
          padding: '0px',
          margin: '0px',
          justifyContent: 'center',
          alignItems: 'center',
          transition: 'all 0.3s ease-out 0s',
        }}
      >
        <Box
          sx={{
            width: '80%',
            top: '100px',
            position: 'relative',
            marginLeft: 'auto',
            marginRight: 'auto',
            transition: 'all 0.3s ease-out 0s',
          }}
        >
          <Grid container direction="column" spacing={2}>
            <Grid item xs={12}>
              <h1 style={{ color: 'black', fontWeight: '400' }}>
                Daily Research Report || August. 05, 2024
              </h1>
              <p>
                <small>
                  Research reports are prepared by our research analysts who
                  have deep industry knowledge and experience
                </small>
              </p>
              <hr />
            </Grid>

            <Grid container>
              <Grid
                sx={{
                  border: '1px solid #c6c5ca',
                  borderRadius: '5px',
                  padding: '5px 10px',
                  marginTop: '15px',
                  float: 'left',
                  marginRight: '35px',
                }}
                item
                xs={12}
                md={3.7}
              >
                <h6
                  style={{
                    fontSize: '16px',
                    fontFamily: 'poppins sans-serif !important',
                    lineHeight: '1.5',
                    margin: '0px',
                    fontWeight: '600',
                    textAlign: 'center',
                  }}
                >
                  Outlook
                  <hr />
                </h6>
                <p>
                  <span
                    style={{
                      fontSize: '10pt',
                      textAlign: 'justify',
                      color: 'black',
                    }}
                  >
                    The GIFT Nifty trends indicate a negative opening for the
                    broader index in India, with a potential loss of 360.
                    points.
                  </span>
                </p>
                <p style={{ textAlign: 'justify' }}></p>
                <p>
                  <span
                    style={{
                      fontSize: '10pt',
                      textAlign: 'justify',
                      color: 'black',
                    }}
                  >
                    During today's trading session, the Nifty 50 closed at
                    24,717.7, while the BSE Sensex concluded at 80,981.95.
                    Looking ahead, the projected support and resistance levels
                    for the Nifty 50 in upcoming sessions are anticipated to be
                    at 24,600 and 25,000, respectively.
                  </span>
                </p>
              </Grid>
              <Grid
                sx={{
                  border: '1px solid #c6c5ca',
                  borderRadius: '5px',
                  padding: '5px 10px',
                  marginTop: '15px',
                  float: 'left',
                }}
                item
                xs={12}
                md={3.7}
              >
                <h6
                  style={{
                    fontSize: '16px',
                    fontFamily: 'poppins sans-serif !important',
                    lineHeight: '1.5',
                    margin: '0px',
                    fontWeight: '600',
                    textAlign: 'center',
                  }}
                >
                  Currencies
                  <hr />
                </h6>
                <p>
                  <span
                    style={{
                      fontSize: '10pt',
                      textAlign: 'justify',
                      color: 'black',
                    }}
                  >
                    The Indian rupee is currently trading at 83.8349, showing
                    slight volatility influenced by global market movements and
                    domestic economic factors. Opening at 83.6967 against the US
                    dollar, it initially mirrored gains in most Asian
                    currencies. However, it lost ground later as corporate
                    dollar demand emerged, with US bond yields at 3.786%, down
                    by 0.008%. The rupee closed at 83.8349, up by 0.12% from its
                    previous close.
                  </span>
                </p>
              </Grid>
              <Grid
                sx={{
                  border: '1px solid #c6c5ca',
                  borderRadius: '5px',
                  padding: '5px 10px',
                  marginTop: '15px',
                  float: 'left',
                  marginLeft: '27px',
                }}
                item
                xs={12}
                md={3.7}
              >
                <h6
                  style={{
                    fontSize: '16px',
                    fontFamily: 'poppins sans-serif !important',
                    lineHeight: '1.5',
                    margin: '0px',
                    fontWeight: '600',
                    textAlign: 'center',
                  }}
                >
                  Commodities
                  <hr />
                </h6>
                <p>
                  <span
                    style={{
                      fontSize: '10pt',
                      textAlign: 'justify',
                      color: 'black',
                    }}
                  >
                    Oil prices rebound amid rising Middle East tensions, despite
                    demand concerns
                  </span>
                </p>
                <p style={{ textAlign: 'justify' }}></p>
                <p>
                  <span
                    style={{
                      fontSize: '10pt',
                      textAlign: 'justify',
                      color: 'black',
                    }}
                  >
                    In the latest trading session, gold prices in the national
                    capital increased by ₹102, reaching ₹69,445 per 10 grams,
                    down from the previous settlement of ₹69,325 per 10 grams.
                    Similarly, silver prices down by ₹1,041, closing at ₹82,549
                    per kilogram, compared to the previous ₹83,590 per kilogram.
                  </span>
                </p>
              </Grid>
            </Grid>
            <Grid
              sx={{
                border: '1px solid #ededed',
                marginTop: '50px',
                paddingRight: '16px',
              }}
              item
              xs={12}
            >
              <h6
                style={{
                  fontSize: '13px',

                  paddingTop: '15px',
                  paddingBottom: '15px',
                  borderRadius: '5px',
                }}
              >
                Consolidated Call Tracker{' '}
              </h6>
              <hr />
              <table className="table-stack">
                <thead>
                  <tr>
                    <th className="start">Name</th>
                    <th className="start">Entry</th>
                    <th className="center">Trade</th>
                    <th className="end">Stop Loss</th>
                    <th className="end">Target</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="start">
                      <span className="responsive-label">Name: </span>Ind-swift
                      labs
                    </td>
                    <td className="start">
                      <span className="responsive-label">Entry: </span>Value
                    </td>
                    <td className="center">
                      <span className="responsive-label">Trade: </span>Value
                    </td>
                    <td className="end">
                      <span className="responsive-label">Stop Loss: </span>Value
                    </td>
                    <td className="end">
                      <span className="responsive-label">Target: </span>Value
                    </td>
                  </tr>
                  <tr>
                    <td className="start">
                      <span className="responsive-label">Name: </span> PCBL
                    </td>
                    <td className="start">
                      <span className="responsive-label">Entry: </span>Value
                    </td>
                    <td className="center">
                      <span className="responsive-label">Trade: </span>Value
                    </td>
                    <td className="end">
                      <span className="responsive-label">Stop Loss: </span>Value
                    </td>
                    <td className="end">
                      <span className="responsive-label">Target: </span>Value
                    </td>
                  </tr>
                  <tr>
                    <td className="start">
                      <span className="responsive-label">Name: </span>Roby Mils
                    </td>
                    <td className="start">
                      <span className="responsive-label">Entry: </span>Value
                    </td>
                    <td className="center">
                      <span className="responsive-label">Trade: </span>Value
                    </td>
                    <td className="end">
                      <span className="responsive-label">Stop Loss: </span>Value
                    </td>
                    <td className="end">
                      <span className="responsive-label">Target: </span>Value
                    </td>
                  </tr>
                </tbody>
              </table>
            </Grid>
            <Grid
              sx={{
                border: '1px solid #ededed',
                marginTop: '50px',
                paddingRight: '16px',
              }}
              item
              xs={12}
            >
              <h6
                style={{
                  fontSize: '13px',

                  paddingTop: '15px',
                  paddingBottom: '15px',
                  borderRadius: '5px',
                }}
              >
                Commodity Pivot Table
              </h6>
              <hr />
              <table className="table-stack">
                <thead>
                  <tr>
                    <th className="start">Scrip</th>
                    <th className="start">Expiry</th>
                    <th className="start">S3</th>
                    <th className="end">S2</th>
                    <th className="end">S1</th>
                    <th className="end">Pivot Point</th>
                    <th className="end">R1</th>
                    <th className="end">R2</th>
                    <th className="end">R3</th>
                  </tr>
                </thead>
                <tbody>''</tbody>
              </table>
            </Grid>
            <Grid container>
              <Grid item xs={12} lg={8} md={8}>
                <h6>Economy News</h6>
                <div style={{ maxWidth: '450px' }}>
                  <ul style={{ marginBottom: '50px' }}>
                    <li
                      style={{
                        marginLeft: '8px',
                        marginRight: 'auto',
                        textAlign: 'justify',
                        fontSize: '11pt',
                        listStyle: 'none',
                      }}
                    >
                      <span style={{ fontSize: '11pt' }}>
                        <p style={{ fontSize: '11pt', fontWeight: '400' }}>
                          LTCG Regime Review: The finance ministry may modify
                          the LTCG regime following concerns over the 12.5% tax
                          without indexation impacting property transactions.
                        </p>
                      </span>
                    </li>
                  </ul>
                  <ul style={{ marginBottom: '50px' }}>
                    <li
                      style={{
                        marginLeft: '8px',
                        marginRight: 'auto',
                        textAlign: 'justify',
                        fontSize: '11pt',
                        listStyle: 'none',
                      }}
                    >
                      <span style={{ fontSize: '11pt' }}>
                        <p style={{ fontSize: '11pt', fontWeight: '400' }}>
                          Febi's Goals in India: Febi aims to be the preferred
                          agency for EU companies in India, despite challenges
                          like bureaucratic hurdles, high corruption, and a
                          complex tax system identified in a 2024 survey of
                          German companies.
                        </p>
                      </span>
                    </li>
                  </ul>
                  <ul style={{ marginBottom: '50px' }}>
                    <li
                      style={{
                        marginLeft: '8px',
                        marginRight: 'auto',
                        textAlign: 'justify',
                        fontSize: '11pt',
                        listStyle: 'none',
                      }}
                    >
                      <span style={{ fontSize: '11pt' }}>
                        <p style={{ fontSize: '11pt', fontWeight: '400' }}>
                          Stricter Ad Curbs on Liquor: The Centre plans to
                          enforce tougher advertising restrictions on liquor
                          companies, potentially imposing fines and banning
                          celebrities from endorsing misleading tobacco and
                          liquor ads.
                        </p>
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h6> Corporate News</h6>
                  <ul style={{ marginBottom: '50px' }}>
                    <li
                      style={{
                        marginLeft: '8px',
                        marginRight: 'auto',
                        textAlign: 'justify',
                        fontSize: '11pt',
                        listStyle: 'none',
                      }}
                    >
                      <span style={{ fontSize: '11pt' }}>
                        <p style={{ fontSize: '11pt', fontWeight: '400' }}>
                          Omkara ARC to Buy Rs 6K Cr NPA: Omkara ARC and NARCL
                          placed binding bids for the Stressed Asset
                          Stabilisation Fund's NPA portfolio, leading to an
                          auction for final acquisition.{' '}
                        </p>
                      </span>
                    </li>
                  </ul>
                  <ul style={{ marginBottom: '50px' }}>
                    <li
                      style={{
                        marginLeft: '8px',
                        marginRight: 'auto',
                        textAlign: 'justify',
                        fontSize: '11pt',
                        listStyle: 'none',
                      }}
                    >
                      <span style={{ fontSize: '11pt' }}>
                        <p style={{ fontSize: '11pt', fontWeight: '400' }}>
                          Sunil Mittal highlighted that India's goal to become a
                          $35 trillion economy by 2047 offers significant growth
                          opportunities for Airtel.
                        </p>
                      </span>
                    </li>
                  </ul>
                  <ul style={{ marginBottom: '50px' }}>
                    <li
                      style={{
                        marginLeft: '8px',
                        marginRight: 'auto',
                        textAlign: 'justify',
                        fontSize: '11pt',
                        listStyle: 'none',
                      }}
                    >
                      <span style={{ fontSize: '11pt' }}>
                        <p style={{ fontSize: '11pt', fontWeight: '400' }}>
                          NCAER predicts India's economy could grow over 7% in
                          FY25, potentially reaching 7.5%, driven by a normal
                          monsoon and reduced electoral uncertainty.
                        </p>
                      </span>
                    </li>
                  </ul>
                </div>
              </Grid>
              <Grid item xs={12} md={4}>
                <div
                  style={{
                    border: '1px solid #ededed',
                    borderRadius: '5px',
                    paddingTop: '20px',
                    paddingBottom: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: '30px',
                    paddingLeft: '8px',
                    paddingRight: '8px',
                  }}
                >
                  <div>
                    <h6 style={{ fonntSize: '14px' }}>Securities In Ban</h6>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th
                          style={{
                            textAlign: 'start',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          Symbol
                        </th>
                        <th
                          style={{
                            textAlign: 'end',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          MWPL%
                        </th>
                      </tr>
                    </thead>
                  </table>
                </div>
                <div
                  style={{
                    border: '1px solid #ededed',
                    borderRadius: '5px',
                    paddingTop: '20px',
                    paddingBottom: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: '30px',
                    paddingLeft: '8px',
                    paddingRight: '8px',
                  }}
                >
                  <table style={{ borderCollapse: 'collapse' }}>
                    <thead
                      style={{
                        borderCollapse: 'collapse',
                        borderBottom: '2px solid #ededed',
                      }}
                    >
                      <tr style={{ borderBottom: '2px solid #ededed' }}>
                        <th
                          style={{
                            textAlign: 'start',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          Volatility Index
                        </th>
                        <th
                          style={{
                            textAlign: 'center',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          Nifty
                        </th>
                        <th
                          style={{
                            textAlign: 'end',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          % Chg
                        </th>
                      </tr>
                    </thead>
                    <tbody
                      style={{
                        borderCollapse: 'collapse',
                        borderBottom: '2px solid #ededed',
                      }}
                    >
                      <tr style={{ borderBottom: '2px solid #ededed' }}>
                        <td
                          style={{
                            textAlign: 'start',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          INDIA VIX
                        </td>
                        <td
                          style={{
                            textAlign: 'center',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          14.32
                        </td>

                        <td
                          style={{
                            textAlign: 'end',
                            fontSize: 'small',
                            fontWeight: '400',
                            display: 'flex',
                            justifyContent: 'end',
                          }}
                        >
                          <p
                            style={{
                              padding: '0 12px',
                              backgroundColor: '#d1ffdd',
                              color: '#34a853',
                              fontSize: '10px',
                              cursor: 'pointer',
                              borderRadius: '4px',
                              display: 'flex',
                              alignItems: 'center',
                              width: '70px',
                              height: 'auto',
                              paddingTop: '4px',
                              paddingBottom: '4px',
                              marginTop: '0px',
                              justifyContent: 'center',
                            }}
                          >
                            <ArrowDownward
                              sx={{ height: '12px', position: 'relative' }}
                            />{' '}
                            +10.55%
                          </p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div
                  style={{
                    border: '1px solid #ededed',
                    borderRadius: '5px',
                    paddingTop: '20px',
                    paddingBottom: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: '30px',
                    paddingLeft: '8px',
                    paddingRight: '8px',
                  }}
                >
                  <table style={{ borderCollapse: 'collapse' }}>
                    <thead
                      style={{
                        borderCollapse: 'collapse',
                        borderBottom: '2px solid #ededed',
                      }}
                    >
                      <tr style={{ borderBottom: '2px solid #ededed' }}>
                        <th
                          style={{
                            textAlign: 'start',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          Net Flows (Cr)
                        </th>
                        <th
                          style={{
                            textAlign: 'center',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          Net FII
                        </th>
                        <th
                          style={{
                            textAlign: 'end',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          Net DII
                        </th>
                      </tr>
                    </thead>
                    <tbody
                      style={{
                        borderCollapse: 'collapse',
                        borderBottom: '2px solid #ededed',
                      }}
                    >
                      <tr style={{ borderBottom: '2px solid #ededed' }}>
                        <td
                          style={{
                            textAlign: 'start',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          INDIA VIX
                        </td>
                        <td
                          style={{
                            textAlign: 'center',
                            color: '#dc3545 ',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          -3310.0
                        </td>
                        <td
                          style={{
                            textAlign: 'end',
                            fontSize: 'small',
                            fontWeight: '400',

                            color: '#34a853',
                          }}
                        >
                          290.23
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div
                  style={{
                    border: '1px solid #ededed',
                    borderRadius: '5px',
                    paddingTop: '20px',
                    paddingBottom: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: '30px',
                    paddingLeft: '8px',
                    paddingRight: '8px',
                  }}
                >
                  <table style={{ borderCollapse: 'collapse' }}>
                    <thead
                      style={{
                        borderCollapse: 'collapse',
                        borderBottom: '2px solid #ededed',
                      }}
                    >
                      <tr style={{ borderBottom: '2px solid #ededed' }}>
                        <th
                          style={{
                            textAlign: 'start',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          Interest Rates
                        </th>
                        <th
                          style={{
                            textAlign: 'center',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          Value
                        </th>
                        <th
                          style={{
                            textAlign: 'end',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          % Chg
                        </th>
                      </tr>
                    </thead>
                    <tbody
                      style={{
                        borderCollapse: 'collapse',
                        borderBottom: '2px solid #ededed',
                      }}
                    >
                      <tr style={{ borderBottom: '2px solid #ededed' }}>
                        <td
                          style={{
                            textAlign: 'start',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          10 Yr. bond yield
                        </td>
                        <td
                          style={{
                            textAlign: 'center',
                            color: '#dc3545 !important',
                            fontSize: 'small',
                            fontWeight: '400',
                          }}
                        >
                          6.9
                        </td>
                        <td
                          style={{
                            textAlign: 'end',
                            fontSize: 'small',
                            fontWeight: '400',

                            display: 'flex',
                            justifyContent: 'end',
                          }}
                        >
                          <p
                            style={{
                              padding: '0 12px',
                              backgroundColor: '#d1ffdd',
                              color: '#34a853',
                              fontSize: '10px',
                              cursor: 'pointer',
                              borderRadius: '4px',
                              display: 'flex',
                              alignItems: 'center',
                              width: '70px',
                              height: 'auto',
                              paddingTop: '4px',
                              paddingBottom: '4px',
                              marginTop: '0px',
                              justifyContent: 'center',
                            }}
                          >
                            <ArrowDownward
                              sx={{ height: '12px', position: 'relative' }}
                            />{' '}
                            +10.55%
                          </p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <h6>US and European Markets</h6>
              <ul style={{ marginBottom: '50px' }}>
                <li
                  style={{
                    marginLeft: '8px',
                    marginRight: 'auto',
                    textAlign: 'justify',
                    fontSize: '11pt',
                    listStyle: 'none',
                  }}
                >
                  <span style={{ fontSize: '11pt' }}>
                    <p style={{ fontSize: '11pt', fontWeight: '400' }}>
                      European markets showed mixed results, with the FTSE 100
                      down by 1.31% and the DAX down by 0.25%.
                    </p>
                  </span>
                </li>
              </ul>
              <ul style={{ marginBottom: '50px' }}>
                <li
                  style={{
                    marginLeft: '8px',
                    marginRight: 'auto',
                    textAlign: 'justify',
                    fontSize: '11pt',
                    listStyle: 'none',
                  }}
                >
                  <span style={{ fontSize: '11pt' }}>
                    <p style={{ fontSize: '11pt', fontWeight: '400' }}>
                      During the recent trading session, market trends varied
                      between North and South America. Brazil's Bovespa index
                      down by 1.21%, whereas the S&P 500 index in the United
                      States remained mostly stable, down by 1.84%.
                    </p>
                  </span>
                </li>
              </ul>
              <h6>Asian Markets </h6>
              <ul style={{ marginBottom: '50px' }}>
                <li
                  style={{
                    marginLeft: '8px',
                    marginRight: 'auto',
                    textAlign: 'justify',
                    fontSize: '11pt',
                    listStyle: 'none',
                  }}
                >
                  <span style={{ fontSize: '11pt' }}>
                    <p style={{ fontSize: '11pt', fontWeight: '400' }}>
                      The Asian markets exhibited a blend of outcomes, with the
                      Nikkei 225 showing a modest Down of 5.48%, the Shanghai
                      Composite down by 0.60%, and the Shenzhen Composite edging
                      Down by 0.37%.
                    </p>
                  </span>
                </li>
              </ul>
            </Grid>
            <Grid item>
              <h5 style={{ textAlign: 'center' }}>DISCLAIMER</h5>
              <p>
                This report is only for the information of our customers.
                Recommendations, opinions, or suggestions are given with the
                understanding that readers acting on this informationassume all
                risks involved. The information provided herein is not to be
                construed as an offer to buy or sell securities of any kind. ATS
                and/or its group companies do not asassume any responsibility or
                liability resulting from the use of such information.
              </p>
            </Grid>
          </Grid>
        </Box>
        <Grid sx={{ top: '10px', position: 'relative' }} item>
          <Footer />
        </Grid>
        <Grid item sx={{ top: '10px', position: 'relative' }} xs={12} md={6}>
          <FooterContent />
        </Grid>
      </Box>
    </div>
  );
};

export default MorningReportsDetails;
