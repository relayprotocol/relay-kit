export interface paths {
    "/kyc/sessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": {
                        orderId?: string;
                        withdrawer?: {
                            chainId: number;
                            address: string;
                        };
                    } & ({
                        orderId: string;
                    } | {
                        withdrawer: {
                            chainId: number;
                            address: string;
                        };
                    });
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            orderId?: string;
                            withdrawer?: {
                                chainId: number;
                                address: string;
                            };
                            kyc: {
                                /** @enum {string} */
                                status: "required" | "pending" | "approved" | "resubmission_required" | "rejected";
                            };
                            session: {
                                token: string;
                                sdk: {
                                    /** @enum {string} */
                                    provider: "persona";
                                    inquiryId: string;
                                    sessionToken: string;
                                };
                            };
                        } & ({
                            orderId: string;
                        } | {
                            withdrawer: {
                                chainId: number;
                                address: string;
                            };
                        });
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/kyc/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            orderId?: string;
                            withdrawer?: {
                                chainId: number;
                                address: string;
                            };
                            kyc: {
                                /** @enum {string} */
                                status: "required" | "pending" | "approved" | "resubmission_required" | "rejected";
                            };
                        } & ({
                            orderId: string;
                        } | {
                            withdrawer: {
                                chainId: number;
                                address: string;
                            };
                        });
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/app-fees/{wallet}/balances": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path: {
                    /** @description Wallet to get the app fees for */
                    wallet: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description An array of app fee balances across multiple currencies */
                            balances?: {
                                currency?: {
                                    chainId?: number;
                                    address?: string;
                                    symbol?: string;
                                    name?: string;
                                    decimals?: number;
                                    metadata?: {
                                        logoURI?: string;
                                        verified?: boolean;
                                        isNative?: boolean;
                                    };
                                };
                                amount?: string;
                                amountFormatted?: string;
                                amountUsd?: string;
                                minimumAmount?: string;
                            }[];
                            /** @description Total app fee balance in USD across all currencies. */
                            totalBalanceUsd?: number;
                            /** @description Outstanding fast fill balance in USD that has not yet settled. This amount is deducted from the available collateral for new fast fills and claims. */
                            outstandingFastFillBalanceUsd?: number;
                            /** @description Total balance minus outstanding fast fill balance. The effective collateral available for new fast fills and claims. */
                            availableBalanceUsd?: number;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Descriptive error message */
                            message?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/app-fees/{wallet}/claim": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path: {
                    wallet: string;
                };
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /** @description Chain id of the currency to claim */
                        chainId: number;
                        /** @description Currency to claim */
                        currency: string;
                        /** @description Amount to claim */
                        amount?: string;
                        /** @description The recipient of the claimed funds */
                        recipient: string;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description An array of steps detailing what needs to be done to claim */
                            steps?: {
                                /** @description Unique identifier tied to the step */
                                id?: string;
                                /** @description A call to action for the step */
                                action?: string;
                                /** @description A short description of the step and what it entails */
                                description?: string;
                                /** @description The kind of step, for claims this will be `signature` */
                                kind?: string;
                                /** @description For claims, we'll always have a single `signature` step */
                                items?: {
                                    /** @description Can either be complete or incomplete */
                                    status?: string;
                                    data?: unknown;
                                }[];
                            }[];
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Descriptive error message */
                            message?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/app-fees/{wallet}/claim/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path: {
                    /** @description The EVM wallet holding the app-fee balance */
                    wallet: string;
                };
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /** @description Chain id of the currency to claim */
                        chainId: number;
                        /** @description Currency to claim */
                        currency: string;
                        /** @description Amount to claim in the currency's smallest unit. Defaults to the full balance. */
                        amount?: string;
                        /** @description The recipient of the claimed funds */
                        recipient: string;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description The steps to claim: one signature step */
                            steps: {
                                /** @description Unique identifier tied to the step */
                                id: string;
                                /** @description A call to action for the step */
                                action: string;
                                /** @description A short description of the step */
                                description: string;
                                /** @description Always `signature` for claims */
                                kind: string;
                                /** @description A single signature item */
                                items: {
                                    /** @description Either complete or incomplete */
                                    status: string;
                                    data: {
                                        /** @description EIP-712 typed data binding the claim's wallet, recipient, chain, currency, amount, nonce and expiry. Sign it with eth_signTypedData_v4. */
                                        sign: {
                                            /** @enum {string} */
                                            signatureKind: "eip712";
                                            domain: {
                                                name: string;
                                                version: string;
                                            };
                                            types: {
                                                AppFeeClaim: {
                                                    name: string;
                                                    type: string;
                                                }[];
                                            };
                                            /** @enum {string} */
                                            primaryType: "AppFeeClaim";
                                            value: {
                                                wallet: string;
                                                recipient: string;
                                                chainId: number;
                                                currency: string;
                                                amount: string;
                                                /** @description The claim id, single use */
                                                nonce: string;
                                                /** @description Unix seconds after which the claim is refused */
                                                expiry: number;
                                            };
                                        };
                                        post: {
                                            endpoint: string;
                                            method: string;
                                            body: {
                                                kind: string;
                                                requestId: string;
                                            };
                                        };
                                    };
                                }[];
                            }[];
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Descriptive error message */
                            message: string;
                            /** @description Machine-readable error code */
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Descriptive error message */
                            message: string;
                            /** @description Machine-readable error code */
                            errorCode?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/app-fees/{wallet}/claims": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    /** @description Number of claims to return */
                    limit?: number;
                    /** @description Pagination continuation token */
                    continuation?: string;
                };
                header?: never;
                path: {
                    /** @description Wallet address to retrieve claim history for */
                    wallet: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description An array of past app fee claim transactions */
                            claims?: {
                                claimId?: string;
                                wallet?: string;
                                recipient?: string;
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                currency?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                txHash?: string | null;
                                status?: string;
                                createdAt?: string;
                            }[];
                            continuation?: string;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Descriptive error message */
                            message?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/balance/{wallet}/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Balance movements for one wallet: fee sponsorship, fixed-rate settlement, fee credits, deposits and withdrawals. A wallet linked to your integrator returns its full ledger with running balances; any other wallet returns the events your integrator caused on it, plus deposits and settled withdrawals, which are public on-chain. For current balances rather than history, use /app-fees/:wallet/balances. */
        get: {
            parameters: {
                query?: {
                    /** @description Return only events belonging to this request. */
                    requestId?: string;
                    /** @description Comma-separated request ids, at most 20 per call. Use a type and time range instead for a reconciliation sweep. */
                    requestIds?: string;
                    /** @description Comma-separated event types to filter by. Events matching any of the given types are returned. Omit for all. Supported values: fee-credit, fee-sponsorship-payment, fee-sponsorship-refund, gasless-refund, balance-withdraw, balance-deposit, gas-sponsorship-payment, fixed-rate-credit, fixed-rate-debit, fixed-bps-pnl, fast-fill-hold, fast-fill-release, admin-manual-adjustment. */
                    type?: string;
                    /** @description Restrict to one chain. */
                    chainId?: number | null;
                    /** @description Restrict to one currency. Pair with `chainId` for non-EVM currencies. */
                    currency?: string | null;
                    /** @description Only events created at or after this unix timestamp, in seconds. */
                    startTimestamp?: number | null;
                    /** @description Only events created at or before this unix timestamp, in seconds. */
                    endTimestamp?: number | null;
                    /** @description Maximum number of events to return per page. */
                    limit?: number | null;
                    /** @description Pagination cursor returned by a previous response. Pass it back to fetch the next page. */
                    continuation?: string | null;
                };
                header?: {
                    /** @description API key. Required. */
                    "x-api-key"?: string;
                };
                path: {
                    /** @description Wallet address. A wallet linked to your integrator returns its full ledger; any other returns the events your integrator caused on it, plus deposits and settled withdrawals, which are public on-chain. */
                    wallet: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            wallet?: string;
                            events?: {
                                /** @description Event identifier. Also the pagination cursor value. */
                                id?: string;
                                /** @enum {string} */
                                type?: "fee-credit" | "fee-sponsorship-payment" | "fee-sponsorship-refund" | "gasless-refund" | "balance-withdraw" | "balance-deposit" | "gas-sponsorship-payment" | "fixed-rate-credit" | "fixed-rate-debit" | "fixed-bps-pnl" | "fast-fill-hold" | "fast-fill-release" | "admin-manual-adjustment";
                                /** @description The request this event belongs to. Null for events that are not request-scoped, such as deposits and withdrawals. */
                                requestId?: string | null;
                                wallet?: string;
                                /** @description Signed change to the balance. Negative amounts are debits. */
                                delta?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                };
                                /** @description Balance after this event. Returned only for a wallet linked to your integrator, where the whole ledger is visible and the running balance reconciles. */
                                balanceAfter?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                } | null;
                                /** @description Type-specific context. Present only where the event carries it; absent on rows written before the field existed. */
                                details?: {
                                    /** @description Withdrawal identifier. Present on `balance-withdraw` events only. */
                                    claimId?: string | null;
                                    /** @description The fixed rate the request was quoted at, e.g. `1:1`. */
                                    fixedRate?: string | null;
                                    currencyIn?: {
                                        chainId?: number;
                                        address?: string;
                                    } | null;
                                    currencyOut?: {
                                        chainId?: number;
                                        address?: string;
                                    } | null;
                                    currencyOutAmount?: string | null;
                                    /** @description What the output would have been at market. The settled delta is the difference between this and the amount delivered at the fixed rate. */
                                    marketAmountOut?: string | null;
                                    /** @description Requests covered by an event that spans more than one, such as a fast-fill write-off. */
                                    requestIds?: string[] | null;
                                } | null;
                                createdAt?: string;
                            }[];
                            continuation?: string | null;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                403: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chains": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    includeChains?: string | null;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description An array of supported chains */
                            chains?: {
                                id?: number;
                                name?: string;
                                displayName?: string;
                                httpRpcUrl?: string;
                                wsRpcUrl?: string;
                                explorerUrl?: string;
                                explorerName?: string;
                                explorerPaths?: {
                                    transaction?: string;
                                    address?: string;
                                    token?: string;
                                } | null;
                                /** @description If the network supports depositing to this chain, e.g. allows this chain to be set as the destination chain */
                                depositEnabled?: boolean;
                                /** @description If any token on this chain can be a deposit-address input. Routes still require a quote. */
                                depositAddressEnabled?: boolean;
                                /** @enum {string} */
                                tokenSupport?: "All" | "Limited";
                                /** @description If relaying to and from this chain is disabled */
                                disabled?: boolean;
                                /** @description The value limit at which the chain is partially disabled, if 0, the chain is not partially disabled. i.e, 1000000000000000000 to designate 1 ETH max withdrawal/deposit */
                                partialDisableLimit?: number;
                                /** @description If the chain is experiencing issues where blocks are lagging behind or not being produced */
                                blockProductionLagging?: boolean;
                                currency?: {
                                    id?: string;
                                    symbol?: string;
                                    name?: string;
                                    address?: string;
                                    decimals?: number;
                                    supportsBridging?: boolean;
                                };
                                /** @description The fee in bps for withdrawing from this chain */
                                withdrawalFee?: number;
                                /** @description The fee in bps for depositing to this chain */
                                depositFee?: number;
                                /** @description If the chain has surge pricing enabled */
                                surgeEnabled?: boolean;
                                /** @description An array of featured erc20 currencies */
                                featuredTokens?: {
                                    id?: string;
                                    symbol?: string;
                                    name?: string;
                                    address?: string;
                                    decimals?: number;
                                    /** @description If the currency supports bridging */
                                    supportsBridging?: boolean;
                                    metadata?: {
                                        logoURI?: string;
                                    };
                                }[];
                                /** @description An array of erc20 currencies that the solver accepts directly as input */
                                erc20Currencies?: {
                                    id?: string;
                                    symbol?: string;
                                    name?: string;
                                    address?: string;
                                    decimals?: number;
                                    /** @description If the currency supports bridging */
                                    supportsBridging?: boolean;
                                    /** @description If the erc20 currency supports permit via signature (EIP-2612) */
                                    supportsPermit?: boolean;
                                    /** @description The fee in bps for withdrawing from this chain */
                                    withdrawalFee?: number;
                                    /** @description The fee in bps for depositing to this chain */
                                    depositFee?: number;
                                    /** @description If the chain has surge pricing enabled */
                                    surgeEnabled?: boolean;
                                }[];
                                /** @description An array of all currencies that the solver accepts directly as input, including native currency if applicable */
                                solverCurrencies?: {
                                    id?: string;
                                    symbol?: string;
                                    name?: string;
                                    address?: string;
                                    decimals?: number;
                                }[];
                                /** @description The URL to the chain icon */
                                iconUrl?: string | null;
                                /** @description The URL to the chain logo */
                                logoUrl?: string | null;
                                /** @description Brand color code */
                                brandColor?: string | null;
                                /** @description Relay contract addresses */
                                contracts?: {
                                    multicall3?: string;
                                    multicaller?: string;
                                    onlyOwnerMulticaller?: string;
                                    relayReceiver?: string;
                                    erc20Router?: string;
                                    approvalProxy?: string;
                                    v3?: {
                                        erc20Router?: string;
                                        approvalProxy?: string;
                                    };
                                    /** @description RelayRouter 3.2 and its approval proxy. Relay routes through them on a chain when erc20Router and approvalProxy show these addresses */
                                    "v3.2"?: {
                                        erc20Router?: string;
                                        approvalProxy?: string;
                                    };
                                };
                                /**
                                 * @description The type of VM the chain runs on
                                 * @enum {string}
                                 */
                                vmType?: "bvm" | "evm" | "svm" | "tvm" | "tonvm" | "hypevm" | "lvm" | "xrpvm" | "hederavm" | "atlasvm";
                                explorerQueryParams?: {
                                    [key: string]: unknown;
                                } | null;
                                /** @description The chain id which the chain rolls up to. This is always set as Ethereum for L1 chains */
                                baseChainId?: number | null;
                                /** @description If applicable, a status message for the chain */
                                statusMessage?: string | null;
                                /** @description An array of solver addresses in use on the chain, including active multi-EOA and VM-specific service signer addresses. */
                                solverAddresses?: string[];
                                tags?: string[];
                                protocol?: {
                                    v2?: {
                                        chainId?: string | null;
                                        depository?: string | null;
                                        depositoryVault?: string | null;
                                    };
                                };
                            }[];
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chains/liquidity": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query: {
                    chainId: number;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Available solver balances per configured currency on the requested chain. */
                            liquidity?: {
                                chainId?: number;
                                currencyId?: string;
                                symbol?: string;
                                address?: string;
                                decimals?: number;
                                /** @description Main EOA solver balance in the currency's smallest unit (e.g. wei for ETH) */
                                balance?: string;
                                /** @description Solver balance expressed in USD */
                                amountUsd?: string;
                            }[];
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chains/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    chainId?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description A boolean indicating if the chain is healthy (true) or not (false) */
                            healthy?: boolean;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            code?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/config": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @deprecated */
        get: {
            parameters: {
                query: {
                    originChainId: string;
                    destinationChainId: string;
                    /** @description User address, when supplied returns user balance and max bridge amount */
                    user?: string;
                    /** @description Restricts the user balance and capacity to a particular currency when supplied with a currency address. Defaults to native currency */
                    currency?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            enabled?: boolean;
                            user?: {
                                /** @description Balance on the origin chain in the native or supplied currency */
                                balance?: string;
                                /** @description Maximum amount that the user can bridge after fees in the native or supplied currency */
                                maxBridgeAmount?: string;
                            };
                            solver?: {
                                address?: string;
                                /** @description Balance of the solver on the destination chain. Denoted in wei */
                                balance?: string;
                                /** @description How much of the given currency is available to be bridged per bridge request. Denoted in wei */
                                capacityPerRequest?: string;
                            };
                            /**
                             * @deprecated
                             * @description Deprecated: canonical plus bridging has been removed, so this is always false
                             */
                            supportsExternalLiquidity?: boolean;
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/config/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @deprecated */
        get: {
            parameters: {
                query: {
                    originChainId: string;
                    destinationChainId: string;
                    /** @description User address, when supplied returns user balance and max bridge amount */
                    user?: string;
                    /** @description Restricts the user balance and capacity to a particular currency when supplied with a currency id. Defaults to the native currency of the destination chain. */
                    currency?: "btc" | "kbtc" | "cirbtc" | "cgt" | "dai" | "eth" | "pop" | "tg7" | "tia" | "usdc" | "usdc.e" | "usdt" | "sol" | "weth" | "ape" | "g7" | "pengu" | "plume" | "plumeusd" | "somi" | "xpl" | "usde" | "mon" | "musd" | "usdm" | "pyusd" | "cash" | "pusd" | "bnb" | "usdg" | "pathusd" | "ausd" | "ousd" | "usdc.e-cronos";
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            enabled?: boolean;
                            user?: {
                                /** @description Balance on the origin chain in the native or supplied currency */
                                balance?: string;
                                /** @description Maximum amount that the user can bridge after fees in the native or supplied currency */
                                maxBridgeAmount?: string;
                            };
                            /** @description Total fee in the native or supplied currency for the bridge operation */
                            fee?: string;
                            solver?: {
                                address?: string;
                                /** @description Balance of the solver on the destination chain. Denoted in wei */
                                balance?: string;
                                /** @description How much of the given currency is available to be bridged per bridge request. Denoted in wei */
                                capacityPerRequest?: string;
                            };
                            /**
                             * @deprecated
                             * @description Deprecated: canonical plus bridging has been removed, so this is always false
                             */
                            supportsExternalLiquidity?: boolean;
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            code?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/deposit-addresses/v1": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    /** @description The deposit address to look up. Provide either `address` or `requestId`. */
                    address?: string;
                    /** @description The original requestId the deposit address was created for. Provide either `address` or `requestId`. */
                    requestId?: string;
                };
                header?: {
                    /** @description API key for authentication. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description The deposit address. */
                            depositAddress: string;
                            /**
                             * @description The deposit address type.
                             * @enum {string}
                             */
                            type: "open" | "strict";
                            /** @description The original requestId the deposit address was created for. */
                            requestId: string;
                            /** @description The chain the deposit address was created on. */
                            chainId: number;
                            /** @description ISO 8601 timestamp of when the deposit address was created. */
                            createdAt: string;
                            /** @description Origin currency id from the originating quote request. Null when the quote request is unavailable. */
                            currency?: string | null;
                            /** @description Refund address from the originating quote request. Null when unset or the quote request is unavailable. */
                            refundTo?: string | null;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/deposit-addresses/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    address?: string;
                    depositAddressId?: string;
                    pageSize?: number;
                    pageToken?: string;
                };
                header?: {
                    /** @description API key for authentication. */
                    "x-api-key"?: string;
                    /** @description Developer portal key for authentication. */
                    "x-dev-portal-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            data: {
                                depositAddress: {
                                    id: string;
                                    address: string;
                                    originChainId: number;
                                    originCurrency: string;
                                    destinationChainId: number;
                                    destinationCurrency: string;
                                    destinationRecipient: string;
                                    refundTo: string;
                                    oneTimeUse: boolean;
                                    isEnabled: boolean;
                                    createdAt: string;
                                };
                                deposits: {
                                    id: string;
                                    /** @enum {string} */
                                    status: "detected" | "sweeping" | "swept" | "filled" | "refunded" | "failed" | "needs_manual";
                                    chainId: number;
                                    transactionHash: string;
                                    eventIndex: string;
                                    sender: string | null;
                                    currency: string;
                                    amount: string;
                                    amountFormatted: string | null;
                                    amountUsd: string | null;
                                    detectedAt: string;
                                }[];
                                sweeps: {
                                    id: string;
                                    depositId: string;
                                    /** @enum {string} */
                                    purpose: "fill" | "refund";
                                    /** @enum {string} */
                                    status: "pending" | "submitted" | "confirmed" | "failed";
                                    chainId: number;
                                    recipient: string;
                                    currency: string;
                                    amount: string;
                                    amountFormatted: string | null;
                                    amountUsd: string | null;
                                    transactionHash: string | null;
                                    createdAt: string;
                                    updatedAt: string;
                                }[];
                                fills: {
                                    sweepId: string;
                                    requestId: string | null;
                                    orderId: string | null;
                                    chainId: number | null;
                                    recipient: string | null;
                                    currency: string | null;
                                    amount: string | null;
                                    amountFormatted: string | null;
                                    amountUsd: string | null;
                                    transactions: {
                                        chainId: number;
                                        hash: string;
                                    }[];
                                    updatedAt: string;
                                    /** @enum {string} */
                                    status: "submitted" | "success" | "failure";
                                    /** @enum {string|null} */
                                    failureReason: "fill_failed" | null;
                                }[];
                                refunds: {
                                    sweepId: string;
                                    requestId: string | null;
                                    orderId: string | null;
                                    chainId: number | null;
                                    recipient: string | null;
                                    currency: string | null;
                                    amount: string | null;
                                    amountFormatted: string | null;
                                    amountUsd: string | null;
                                    transactions: {
                                        chainId: number;
                                        hash: string;
                                    }[];
                                    updatedAt: string;
                                    /** @enum {string} */
                                    status: "pending" | "success" | "failure";
                                    /** @enum {string|null} */
                                    failureReason: "refund_failed" | "refund_below_fees" | null;
                                }[];
                                recoveryCases?: {
                                    id: string;
                                    depositId: string;
                                    sweepId: string | null;
                                    reason: string;
                                    /** @enum {string} */
                                    status: "open" | "manual_review_required" | "resolved";
                                    recipient: string | null;
                                    currency: string;
                                    amount: string;
                                    createdAt: string;
                                    updatedAt: string;
                                }[];
                                nextPageToken: string | null;
                            };
                            timestamp: string;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                503: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/deposit-addresses/{depositAddressId}/disable/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description API key for authentication. */
                    "x-api-key"?: string;
                    /** @description Developer portal key for authentication. */
                    "x-dev-portal-key"?: string;
                };
                path: {
                    depositAddressId: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                503: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/deposit-addresses/{depositAddressId}/update/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Update a Deposit Address V2 that the caller's integrator owns. Omitted fields keep their current value. New pricing applies to deposits quoted after the update. A first deposit that matches the original quote keeps that quote until it expires. */
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description API key for authentication. */
                    "x-api-key"?: string;
                    /** @description Developer portal key for authentication. It cannot change pricing. */
                    "x-dev-portal-key"?: string;
                };
                path: {
                    depositAddressId: string;
                };
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": {
                        /** @description Whether the address accepts new deposits. A one-time address cannot be enabled after it receives a deposit. */
                        isEnabled?: boolean;
                        /** @description Fixed rate as 'input:output', for example '1:1'. Use null to remove it. Only the API key that created the address can change it. */
                        fixedRate?: string | null;
                        /** @description Whether the API key's sponsoring wallet pays the fees. Only the API key that created the address can change it. */
                        subsidizeFees?: boolean;
                        /** @description Fee components to sponsor. Requires subsidizeFees: true. If omitted, the address keeps its current components. */
                        sponsoredFeeComponents?: ("execution" | "swap" | "relay" | "app" | "rent")[];
                        /** @description The max subsidization amount in USDC decimal format, e.g 1000000 = $1. Use null to remove the cap. Requires subsidizeFees: true. If omitted, the address keeps its current cap. */
                        maxSubsidizationAmount?: string | null;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                403: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                503: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/execute/permits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @deprecated */
        post: {
            parameters: {
                query: {
                    /** @description The permit signature. */
                    signature: string;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /** @description The kind of signature. This value is returned in the quote API steps body field. e.g eip3009, permit2 or multicall-authorization (the extra EIP-712 signature of the approval proxy 3.1+ EIP-3009 flow, to be posted before the eip3009 signature) */
                        kind: string;
                        /** @description The requestId of the quote this permit signature applies to. Returned in the quote API steps body field. */
                        requestId: string;
                        /**
                         * @description The API value returned from the quote API steps body field.
                         * @enum {string}
                         */
                        api?: "bridge" | "swap" | "user-swap";
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            steps?: {
                                id?: string;
                                action?: string;
                                description?: string;
                                kind?: string;
                                items?: {
                                    status?: string;
                                    data?: {
                                        to?: string;
                                        data?: string;
                                        value?: string;
                                        chainId?: number;
                                    };
                                    check?: {
                                        endpoint?: string;
                                        method?: string;
                                    };
                                }[];
                            }[];
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                            errorData?: {
                                chainId?: number;
                                currency?: string;
                                required?: string;
                                available?: string;
                                spender?: string;
                            };
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/execute/permits/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query: {
                    /** @description The permit signature. */
                    signature: string;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /** @description The kind of signature. This value is returned in the quote API steps body field. e.g eip3009, permit2 or multicall-authorization (the extra EIP-712 signature of the approval proxy 3.1+ EIP-3009 flow, to be posted before the eip3009 signature) */
                        kind: string;
                        /** @description The requestId of the quote this permit signature applies to. Returned in the quote API steps body field. */
                        requestId: string;
                        /**
                         * @description The API value returned from the quote API steps body field. Required for permit2 and eip3009; optional for other kinds.
                         * @enum {string}
                         */
                        api?: "bridge" | "swap" | "user-swap";
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            steps?: {
                                /** @description Step kind identifier; IDs may repeat. Execute steps in array order. */
                                id: string;
                                action: string;
                                description: string;
                                kind: string;
                                status: string;
                                data?: {
                                    to: string;
                                    data: string;
                                    value: string;
                                    chainId: number;
                                    gas?: string;
                                    maxFeePerGas?: string;
                                    maxPriorityFeePerGas?: string;
                                    gasPrice?: string;
                                };
                                depositAddress?: {
                                    address?: string;
                                    /** @enum {string} */
                                    type?: "strict" | "open";
                                    depositor?: string | null;
                                    depositTxHash?: string | null;
                                    /** @description Origin-chain address that can recover deposit-address funds if the recipient wallet is later blocked. Null when not specified. */
                                    recoveryAddress?: string | null;
                                } | null;
                                depositAddressId?: string;
                                check?: {
                                    endpoint: string;
                                    /** @enum {string} */
                                    method: "GET";
                                };
                            }[];
                        };
                    };
                };
                /** @description Default Response */
                "4XX": {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                            requestId?: string;
                            errorData?: {
                                chainId?: number;
                                currency?: string;
                                required?: string;
                                available?: string;
                                spender?: string;
                            };
                        };
                    };
                };
                /** @description Default Response */
                "5XX": {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                            requestId?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/quote": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * @deprecated
         * @description This endpoint is deprecated. Use /quote/v3 instead.
         */
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /**
                         * @description Address that is depositing funds on the origin chain and submitting transactions or signatures
                         * @default 0x03508bb71268bba25ecacc8f620e01866650532c
                         */
                        user: string;
                        /** @description Address that is receiving the funds on the destination chain, if not specified then this will default to the user address */
                        recipient?: string;
                        /** @default 8453 */
                        originChainId: number;
                        /** @default 10 */
                        destinationChainId: number;
                        /** @default 0x0000000000000000000000000000000000000000 */
                        originCurrency: string;
                        /** @default 0x0000000000000000000000000000000000000000 */
                        destinationCurrency: string;
                        /**
                         * @description Amount to swap as the base amount (can be switched to exact input/output using the dedicated flag), denoted in the smallest unit of the specified currency (e.g., wei for ETH)
                         * @default 1000000000000000000
                         */
                        amount: string;
                        /**
                         * @description Whether to use the amount as the output or the input for the basis of the swap
                         * @default EXACT_INPUT
                         * @enum {string}
                         */
                        tradeType: "EXACT_INPUT" | "EXACT_OUTPUT" | "EXPECTED_OUTPUT";
                        txs?: {
                            to?: string;
                            value?: string;
                            data?: string;
                            originalTxValue?: string;
                        }[];
                        /** @description Total gas limit for the destination chain call transactions */
                        txsGasLimit?: number;
                        /** @description Authorization list for EIP-7702 transactions to be executed on destination chain */
                        authorizationList?: {
                            chainId: number;
                            address: string;
                            nonce: number;
                            yParity: number;
                            r: string;
                            s: string;
                        }[];
                        /** @description Additional data needed for specific routes */
                        additionalData?: {
                            /** @description If the request originates from Bitcoin and the user is a P2SH address, the public key is needed to be able to generate the transaction data */
                            userPublicKey?: string;
                        };
                        referrer?: string;
                        referrerAddress?: string;
                        /** @description Address to send the refund to in the case of failure, if not specified then the recipient address or user address is used */
                        refundTo?: string;
                        /** @description Origin-chain address used for deposit-address fund recovery. Requires useDepositAddress=true. */
                        recoveryAddress?: string;
                        /**
                         * @deprecated
                         * @description Always refund on the origin chain in case of any issues
                         */
                        refundOnOrigin?: boolean;
                        /** @description If set, the destination fill will include a gas topup to the recipient (only supported for EVM chains if the requested currency is not the gas currency on the destination chain) */
                        topupGas?: boolean;
                        /** @description The destination gas topup amount in USD decimal format, e.g 100000 = $1. topupGas is required to be enabled. Defaults to 2000000 ($2) */
                        topupGasAmount?: string;
                        /**
                         * @description Enabling will send any swap surplus when doing exact output operations to the solver EOA, otherwise it will be swept to the recipient
                         * @default false
                         */
                        enableTrueExactOutput?: boolean;
                        /**
                         * @description Enable this to avoid direct transfers to the depository (only relevant for EVM and v2 protocol flow)
                         * @default true
                         */
                        explicitDeposit?: boolean;
                        /**
                         * @deprecated
                         * @description Deprecated: canonical+ bridging has been removed and this flag is ignored
                         */
                        useExternalLiquidity?: boolean;
                        /**
                         * @deprecated
                         * @description Deprecated: fallback routes have been removed and this flag is ignored
                         */
                        useFallbacks?: boolean;
                        /** @description Enable this to use permit (eip3009) when bridging, only works on supported currency such as usdc */
                        usePermit?: boolean;
                        /** @description How long the permit remains valid, in seconds: an integer from 60 to 86399, or 0 for the default of 600 (10 minutes), which also applies when omitted. Use at least 120, since some permits take several minutes to land. */
                        permitExpiry?: number;
                        /** @description Opt into the two signature EIP-3009 permit flow of approval proxy 3.1+. The authorize step then starts with a MulticallAuthorization signature item (posted to /execute/permits with kind multicall-authorization, no status check) followed by the EIP-3009 authorization item. Without it, EIP-3009 permits keep the single signature flow on the chain's 3.0 contracts. */
                        useMulticallAuthorization?: boolean;
                        /** @description Return protocol data for on-chain intent validation. This includes protocol.v2.orderSignature and may increase quote latency. */
                        includeProtocolData?: boolean;
                        /**
                         * @description Require exact swap contracts on each EVM leg, overriding the App pin. v3 means 3.0. Unavailable versions and incompatible permit flows return 400 instead of falling back. Only supported for swap execution kinds.
                         * @enum {string}
                         */
                        swapContractsVersion?: "v3" | "v3.2";
                        /** @description Use a deposit address when calldata cannot be sent with the origin transaction. In /quote/v2, creation follows the requested trade type. */
                        useDepositAddress?: boolean;
                        /** @description Makes the deposit address one-time use. On /quote/v2, EXACT_OUTPUT addresses are always one-time use. */
                        strict?: boolean;
                        /** @description Slippage tolerance for the swap, if not specified then the slippage tolerance is automatically calculated to avoid front-running. This value is in basis points (1/100th of a percent), e.g. 50 for 0.5% slippage. Must be 0–10000 bps. */
                        slippageTolerance?: string;
                        /** @description Slippage tolerance for destination gas in the event that the deposit occurs after the order deadline, and more gas is required for the solver to execute the destination transaction. Must be 0–10000 bps. */
                        latePaymentSlippageTolerance?: string;
                        appFees?: {
                            /** @description Address that will receive the app fee */
                            recipient?: string;
                            /** @description App fees to be charged for execution in basis points, e.g. 100 = 1% */
                            fee?: string;
                        }[];
                        /** @description If the request involves specifying transactions to be executed during the deposit transaction, an explicit gas limit must be set when requesting the quote */
                        gasLimitForDepositSpecifiedTxs?: number;
                        /** @description Force executing swap requests via the solver (by default, same-chain swap requests are self-executed) */
                        forceSolverExecution?: boolean;
                        /** @description If the sponsor should pay for the fees associated with the request. Includes gas topup amounts. */
                        subsidizeFees?: boolean;
                        /** @description The fee components to sponsor for swap execution kinds. Requires subsidizeFees=true. Defaults to execution, swap, relay, and app when omitted; rent remains user-paid unless explicitly selected. */
                        sponsoredFeeComponents?: ("execution" | "swap" | "relay" | "app" | "rent")[];
                        /** @description The max subsidization amount in USDC decimal format, e.g 1000000 = $1. subsidizeFees must be enabled. The sponsor will cover fees up to this cap and the user pays any remainder. */
                        maxSubsidizationAmount?: string;
                        /** @description The share of each sponsored fee component the sponsor covers, in bps, e.g 10000 = 100% and 2500 = 25%. subsidizeFees must be enabled. Defaults to full coverage when omitted; the user pays the remainder. Applied before maxSubsidizationAmount, which still caps the sponsor's total. */
                        subsidizationBps?: number;
                        /**
                         * @deprecated
                         * @description Deprecated compatibility alias that adds "rent" to sponsoredFeeComponents.
                         */
                        subsidizeRent?: boolean;
                        /** @description Swap sources to include for swap routing. */
                        includedSwapSources?: string[];
                        /** @description Swap sources to exclude for swap routing. */
                        excludedSwapSources?: string[];
                        /** @description Swap sources to include for swap routing on origin. */
                        includedOriginSwapSources?: string[];
                        /** @description Swap sources to include for swap routing on destination. */
                        includedDestinationSwapSources?: string[];
                        /** @description The gas overhead for the origin chain, this is used to calculate the gas fee for the origin chain when the solver is executing a gasless transaction on the origin chain */
                        originGasOverhead?: number;
                        /** @description The payer to be set for deposit transactions on solana. This account must have enough for fees and rent. */
                        depositFeePayer?: string;
                        /** @description Maximum number of hops to use in solana swap routing. Can reduce transaction size. */
                        maxRouteLength?: number;
                        /** @description Prevents certain ATA creation instructions in solana routing */
                        useSharedAccounts?: boolean;
                        /** @description Restricts solana swap routing to routes that are compatible with Jito bundles. Only set this when the swap will be executed inside a Jito bundle. */
                        forJitoBundle?: boolean;
                        /** @description Whether to include compute unit limit instruction for solana origin requests. */
                        includeComputeUnitLimit?: boolean;
                        /** @description Whether to return the solana deposit transaction in the v1 (SIMD-0385) format: no lookup tables, a 4096 byte limit, and the compute budget in `transactionConfig`. Best effort; the returned step data sets `transactionVersion` to 1 when honored. */
                        useV1Transaction?: boolean;
                        /** @description Whether to ignore price impact errors. */
                        overridePriceImpact?: boolean;
                        /** @description Whether to disable preferred swap provider selection. */
                        disableSwapProviderPreference?: boolean;
                        /** @description Whether to disable origin swaps. */
                        disableOriginSwaps?: boolean;
                        /** @description Whether to return an inexecutable quote meant to be used as a preview. */
                        indicativeQuote?: boolean;
                        /** @description The rate to quote at, as 'input:output' (for example '1:0.9996'). Requires an API key or referrer. Applied only on routes that support fixed-rate quotes, where an API key that is not enabled for them is rejected. A quote that is not priced at this rate still succeeds and warnings contains FIXED_RATE_NOT_APPLIED. */
                        fixedRate?: string;
                        /** @description Requester-provided price (output units per input unit, human units) to compare router quotes against. When fastestInPriceRange is enabled for the API key, destination-leg quotes more than 20% below it are skipped. When useRouteRacingOnOrigin is set, it anchors origin swap route selection: routes priced within a fixed band of it (20% below to 50% above) are preferred, and the best route overall is used when none is in the band. The selected route alone sets the expected and minimum output (with slippageTolerance applied to it); the reference price never sets a floor. Expects a positive decimal string such as "0.000131" (scientific notation is not parsed). Deliberately unconstrained by a schema pattern: a malformed or non-positive value, or one sent by a key without the relevant grant, is ignored and the quote is served without a reference price rather than rejected. */
                        referencePrice?: string;
                        /** @description Whether to use route racing for this quote (executing multiple candidate routes on-chain and keeping the best), when the API key is authorized for it. */
                        useRouteRacing?: boolean;
                        /** @description Minimum fill size in USD eligible for route racing. Defaults to 100. Route racing has no maximum fill size. */
                        routeRacingMinUsdSize?: number;
                        /** @description Whether to use route racing for this quote's origin swap (executing multiple candidate routes on-chain and keeping the best), when the API key is authorized for it and the origin chain is configured for route racing. */
                        useRouteRacingOnOrigin?: boolean;
                        /** @description Time-to-live for the quote, in seconds, measured from when the quote was generated. If the request is not filled within this window it is refunded instead of filled. */
                        ttl?: number;
                        /** @description Opt-in queueing: when the destination fill hits temporarily insufficient liquidity, keep retrying it until the queueingTtl window expires (then refund) instead of refunding immediately. Requires queueingTtl. */
                        useQueueing?: boolean;
                        /** @description Queueing window, in seconds, measured from when the quote was generated. While it is open, a useQueueing request that hits insufficient destination liquidity is retried instead of refunded; once it expires the request is refunded. Independent of ttl. Only used together with useQueueing. */
                        queueingTtl?: number;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description A unique identifier for the quote */
                            requestId?: string;
                            /** @description Present when a request parameter was accepted but not applied to the quote, omitted otherwise. The only code today is FIXED_RATE_NOT_APPLIED; more codes may be added. */
                            warnings?: {
                                /** @enum {string} */
                                code: "FIXED_RATE_NOT_APPLIED";
                                message: string;
                            }[];
                            /**
                             * @description An array of steps detailing what needs to be done to complete the bridge or swap. Each step contains a single item, either a signature or a transaction
                             * @example [
                             *       {
                             *         "id": "deposit",
                             *         "action": "Confirm transaction in your wallet",
                             *         "description": "Depositing funds to the relayer to execute the swap for USDC",
                             *         "kind": "transaction",
                             *         "requestId": "0x92b99e6e1ee1deeb9531b5ad7f87091b3d71254b3176de9e8b5f6c6d0bd3a331",
                             *         "items": [
                             *           {
                             *             "status": "incomplete",
                             *             "data": {
                             *               "from": "0x0CccD55A5Ac261Ea29136831eeaA93bfE07f5Db6",
                             *               "to": "0xf70da97812cb96acdf810712aa562db8dfa3dbef",
                             *               "data": "0x00fad611",
                             *               "value": "1000000000000000000",
                             *               "maxFeePerGas": "12205661344",
                             *               "maxPriorityFeePerGas": "2037863396",
                             *               "chainId": 1
                             *             },
                             *             "check": {
                             *               "endpoint": "/intents/status?requestId=0x92b99e6e1ee1deeb9531b5ad7f87091b3d71254b3176de9e8b5f6c6d0bd3a331",
                             *               "method": "GET"
                             *             }
                             *           }
                             *         ]
                             *       }
                             *     ]
                             */
                            steps?: {
                                /**
                                 * @description Unique identifier tied to the step
                                 * @enum {string}
                                 */
                                id: "deposit" | "approve" | "authorize" | "authorize1" | "authorize2" | "swap" | "send";
                                /** @description A call to action for the step */
                                action: string;
                                /** @description A short description of the step and what it entails */
                                description: string;
                                /** @description The kind of step, can either be a transaction or a signature. Transaction steps require submitting a transaction while signature steps require submitting a signature */
                                kind: string;
                                /** @description A unique identifier for this step, tying all related transactions together */
                                requestId?: string;
                                /** @description The deposit address for the bridge request */
                                depositAddress?: string;
                                /** @description The Deposit Address service resource identifier */
                                depositAddressId?: string;
                                /** @description The item to execute for this step. A step always contains exactly one item, matching the kind of the step (transaction or signature). */
                                items: {
                                    /** @description Can either be complete or incomplete, this can be locally controlled once the step item is completed (depending on the kind) and the check object (if returned) has been verified. Once all step items are complete, the bridge is complete */
                                    status?: string;
                                    data?: unknown;
                                    /** @description Details an endpoint and a method you should poll to get confirmation, the endpoint should return a boolean success flag which can be used to determine if the step item is complete */
                                    check?: {
                                        /** @description The endpoint to confirm that the step item was successfully completed */
                                        endpoint?: string;
                                        /** @description The REST method to access the endpoint */
                                        method?: string;
                                    };
                                }[];
                            }[];
                            fees?: {
                                /**
                                 * @description Origin chain gas fee
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                gas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Combination of the relayerGas and relayerService to give you the full relayer fee
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                relayer?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Destination chain gas fee
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                relayerGas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Fees paid to the relay solver, note that this value can be negative (which represents network rewards for moving in a direction that optimizes liquidity distribution)
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                relayerService?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                app?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description The amount of fees for the request that are subsidized by the request sponsor. Does not include deposit origin gas unless it is a permit based deposit.
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                subsidized?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                            };
                            /** @description Granular fee sponsorship details derived from the solver's internal sponsorship resolution. */
                            feeSponsorship?: {
                                /** @description The quote-time sponsorship expectation for the request. */
                                quoted?: {
                                    /** @description The normalized sponsorship buckets selected for this request. */
                                    selectedComponents: ("execution" | "swap" | "relay" | "app" | "rent")[];
                                    /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                    maxSubsidizationAmount?: string;
                                    /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                    subsidizationBps?: number;
                                    /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                    capHit: boolean;
                                    /** @description Per-bucket sponsorship details for the sponsorable fee components. */
                                    components: {
                                        /** @description Execution fee sponsorship details. */
                                        execution: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Swap fee sponsorship details. */
                                        swap: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Relay protocol fee sponsorship details. */
                                        relay: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description App fee sponsorship details. */
                                        app: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Solana ATA rent sponsorship details. */
                                        rent: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                    };
                                    /**
                                     * @description The total amount sponsored for this phase.
                                     * @example {
                                     *       "currency": {
                                     *         "chainId": 8453,
                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                     *         "symbol": "USDC",
                                     *         "name": "USD Coin",
                                     *         "decimals": 6,
                                     *         "metadata": {
                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                     *           "verified": false,
                                     *           "isNative": false
                                     *         }
                                     *       },
                                     *       "amount": "30754920",
                                     *       "amountFormatted": "30.75492",
                                     *       "amountUsd": "30.901612",
                                     *       "minimumAmount": "30454920"
                                     *     }
                                     */
                                    sponsoredTotal: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    };
                                    /**
                                     * @description The total amount the user paid across the sponsorable fee buckets for this phase.
                                     * @example {
                                     *       "currency": {
                                     *         "chainId": 8453,
                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                     *         "symbol": "USDC",
                                     *         "name": "USD Coin",
                                     *         "decimals": 6,
                                     *         "metadata": {
                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                     *           "verified": false,
                                     *           "isNative": false
                                     *         }
                                     *       },
                                     *       "amount": "30754920",
                                     *       "amountFormatted": "30.75492",
                                     *       "amountUsd": "30.901612",
                                     *       "minimumAmount": "30454920"
                                     *     }
                                     */
                                    userPaysTotal: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    };
                                };
                                /** @description The post-solve sponsorship outcome recorded for the request. */
                                actual?: {
                                    /** @description The normalized sponsorship buckets selected for this request. */
                                    selectedComponents: ("execution" | "swap" | "relay" | "app" | "rent")[];
                                    /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                    maxSubsidizationAmount?: string;
                                    /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                    subsidizationBps?: number;
                                    /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                    capHit: boolean;
                                    /** @description Per-bucket sponsorship details for the sponsorable fee components. */
                                    components: {
                                        /** @description Execution fee sponsorship details. */
                                        execution: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Swap fee sponsorship details. */
                                        swap: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Relay protocol fee sponsorship details. */
                                        relay: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description App fee sponsorship details. */
                                        app: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Solana ATA rent sponsorship details. */
                                        rent: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                    };
                                    /**
                                     * @description The total amount sponsored for this phase.
                                     * @example {
                                     *       "currency": {
                                     *         "chainId": 8453,
                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                     *         "symbol": "USDC",
                                     *         "name": "USD Coin",
                                     *         "decimals": 6,
                                     *         "metadata": {
                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                     *           "verified": false,
                                     *           "isNative": false
                                     *         }
                                     *       },
                                     *       "amount": "30754920",
                                     *       "amountFormatted": "30.75492",
                                     *       "amountUsd": "30.901612",
                                     *       "minimumAmount": "30454920"
                                     *     }
                                     */
                                    sponsoredTotal: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    };
                                    /**
                                     * @description The total amount the user paid across the sponsorable fee buckets for this phase.
                                     * @example {
                                     *       "currency": {
                                     *         "chainId": 8453,
                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                     *         "symbol": "USDC",
                                     *         "name": "USD Coin",
                                     *         "decimals": 6,
                                     *         "metadata": {
                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                     *           "verified": false,
                                     *           "isNative": false
                                     *         }
                                     *       },
                                     *       "amount": "30754920",
                                     *       "amountFormatted": "30.75492",
                                     *       "amountUsd": "30.901612",
                                     *       "minimumAmount": "30454920"
                                     *     }
                                     */
                                    userPaysTotal: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    };
                                    /** @description How much the sponsor ultimately paid, denominated in the sponsor payment currency. */
                                    sponsorPayment?: {
                                        /** @description The sponsor payment amount. */
                                        amount: string;
                                        /** @description The sponsor payment currency address. */
                                        address: string;
                                        /** @description The sponsor payment chain id. */
                                        chainId: number;
                                    };
                                };
                            };
                            /** @description A summary of the swap and what the user should expect to happen given an input */
                            details?: {
                                /** @description The operation that will be performed, possible options are send, swap, wrap, unwrap, bridge */
                                operation?: string;
                                /** @description The address that deposited the funds */
                                sender?: string;
                                /** @description The address that will be receiving the swap output */
                                recipient?: string;
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                currencyIn?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                currencyOut?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                refundCurrency?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                currencyGasTopup?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /** @description The difference between the input and output values, including fees */
                                totalImpact?: {
                                    usd?: string;
                                    percent?: string;
                                };
                                /** @description The impact of the swap, not factoring in fees */
                                swapImpact?: {
                                    usd?: string;
                                    percent?: string;
                                };
                                expandedPriceImpact?: {
                                    /** @description Cost to execute swap or bridge depending on available liquidity. This value can be negative (representing network rewards for improving liquidity distribution) */
                                    swap?: {
                                        usd?: string;
                                    };
                                    /** @description Fees paid to cover transaction execution costs */
                                    execution?: {
                                        usd?: string;
                                    };
                                    /** @description Fees paid to the protocol */
                                    relay?: {
                                        usd?: string;
                                    };
                                    /** @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app */
                                    app?: {
                                        usd?: string;
                                    };
                                    /** @description Fees paid by a sponsor for this request */
                                    sponsored?: {
                                        usd?: string;
                                    };
                                };
                                /** @description The swap rate which is equal to 1 input unit in the output unit, e.g. 1 USDC -> x ETH. This value can fluctuate based on gas and fees. */
                                rate?: string;
                                slippageTolerance?: {
                                    /** @description The total slippage tolerance applied to the order, in basis points (1/100th of a percent), e.g. 50 for 0.5% slippage. The origin and destination breakdowns are alternative allocations of this budget and are not additive. */
                                    total?: string;
                                    /** @description The slippage tolerance on the origin chain swap */
                                    origin?: {
                                        usd?: string;
                                        value?: string;
                                        percent?: string;
                                    };
                                    /** @description The slippage tolerance on the destination chain swap */
                                    destination?: {
                                        usd?: string;
                                        value?: string;
                                        percent?: string;
                                    };
                                };
                                /** @description Estimated swap time in seconds */
                                timeEstimate?: number;
                                /** @description The user's balance in the given currency on the origin chain */
                                userBalance?: string;
                                /** @description Whether the rate for the quote is fixed or dynamic (swap on origin/destination). Always true when operation is send. It does not report whether a requested fixedRate was applied; warnings does. */
                                isFixedRate?: boolean;
                                /** @description The USD cost of the fixed rate vs market rate. Positive means the fixed rate is worse than market (user pays premium), negative means better (user benefits). Only present for fixed rate quotes. */
                                fixedRateFee?: {
                                    usd?: string;
                                };
                                route?: {
                                    /** @description The route taken for the origin chain swap */
                                    origin?: {
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        inputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        outputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        router?: string;
                                        includedSwapSources?: string[];
                                    };
                                    /** @description The route taken for the origin chain swap */
                                    destination?: {
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        inputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        outputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        router?: string;
                                        includedSwapSources?: string[];
                                    };
                                };
                            };
                            /** @description Protocol information for the quote */
                            protocol?: {
                                v2?: {
                                    /** @description The underlying protocol order id */
                                    orderId?: string;
                                    /**
                                     * @description The protocol hub type. Always 'onchain' for the public protocol contract. Mirrors the requests/v3 protocol block.
                                     * @enum {string}
                                     */
                                    hubType?: "onchain";
                                    /** @description The underlying protocol order data */
                                    orderData?: unknown;
                                    /** @description Solver's ECDSA signature over the orderId, returned when includeProtocolData is set. Use ecrecover to verify the commitment on-chain. */
                                    orderSignature?: string;
                                    /** @description The details for the depository payment */
                                    paymentDetails?: {
                                        /** @description The protocol chain id for the payment */
                                        chainId?: string;
                                        /** @description The depository address */
                                        depository?: string;
                                        /** @description The currency of the payment */
                                        currency?: string;
                                        /** @description The amount of the payment */
                                        amount?: string;
                                    };
                                };
                            };
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                            errorData?: string;
                            requestId?: string;
                            approxSimulatedBlock?: number;
                            failedCallData?: {
                                from?: string;
                                to?: string;
                                data?: string;
                                value?: string;
                            };
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                429: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            successor?: string;
                            migrationGuide?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                            requestId?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/quote/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @deprecated */
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /**
                         * @description Address that is depositing funds on the origin chain and submitting transactions or signatures
                         * @default 0x03508bb71268bba25ecacc8f620e01866650532c
                         */
                        user: string;
                        /** @description Address that is receiving the funds on the destination chain, if not specified then this will default to the user address */
                        recipient?: string;
                        /** @default 8453 */
                        originChainId: number;
                        /** @default 10 */
                        destinationChainId: number;
                        /** @default 0x0000000000000000000000000000000000000000 */
                        originCurrency: string;
                        /** @default 0x0000000000000000000000000000000000000000 */
                        destinationCurrency: string;
                        /**
                         * @description Amount to swap as the base amount (can be switched to exact input/output using the dedicated flag), denoted in the smallest unit of the specified currency (e.g., wei for ETH)
                         * @default 1000000000000000000
                         */
                        amount: string;
                        /**
                         * @description Whether to use the amount as the output or the input for the basis of the swap
                         * @default EXACT_INPUT
                         * @enum {string}
                         */
                        tradeType: "EXACT_INPUT" | "EXACT_OUTPUT" | "EXPECTED_OUTPUT";
                        txs?: {
                            to?: string;
                            value?: string;
                            data?: string;
                            originalTxValue?: string;
                        }[];
                        /** @description Total gas limit for the destination chain call transactions */
                        txsGasLimit?: number;
                        /** @description Authorization list for EIP-7702 transactions to be executed on destination chain */
                        authorizationList?: {
                            chainId: number;
                            address: string;
                            nonce: number;
                            yParity: number;
                            r: string;
                            s: string;
                        }[];
                        /** @description Additional data needed for specific routes */
                        additionalData?: {
                            /** @description If the request originates from Bitcoin and the user is a P2SH address, the public key is needed to be able to generate the transaction data */
                            userPublicKey?: string;
                        };
                        referrer?: string;
                        referrerAddress?: string;
                        /** @description Address to send the refund to in the case of failure, if not specified then the recipient address or user address is used */
                        refundTo?: string;
                        /** @description Origin-chain address used for deposit-address fund recovery. Requires useDepositAddress=true. */
                        recoveryAddress?: string;
                        /**
                         * @deprecated
                         * @description Always refund on the origin chain in case of any issues
                         */
                        refundOnOrigin?: boolean;
                        /** @description If set, the destination fill will include a gas topup to the recipient (only supported for EVM chains if the requested currency is not the gas currency on the destination chain) */
                        topupGas?: boolean;
                        /** @description The destination gas topup amount in USD decimal format, e.g 100000 = $1. topupGas is required to be enabled. Defaults to 2000000 ($2) */
                        topupGasAmount?: string;
                        /**
                         * @description Enabling will send any swap surplus when doing exact output operations to the solver EOA, otherwise it will be swept to the recipient
                         * @default false
                         */
                        enableTrueExactOutput?: boolean;
                        /**
                         * @description Enable this to avoid direct transfers to the depository (only relevant for EVM and v2 protocol flow)
                         * @default true
                         */
                        explicitDeposit?: boolean;
                        /**
                         * @deprecated
                         * @description Deprecated: canonical+ bridging has been removed and this flag is ignored
                         */
                        useExternalLiquidity?: boolean;
                        /**
                         * @deprecated
                         * @description Deprecated: fallback routes have been removed and this flag is ignored
                         */
                        useFallbacks?: boolean;
                        /** @description Enable this to use permit (eip3009) when bridging, only works on supported currency such as usdc */
                        usePermit?: boolean;
                        /** @description How long the permit remains valid, in seconds: an integer from 60 to 86399, or 0 for the default of 600 (10 minutes), which also applies when omitted. Use at least 120, since some permits take several minutes to land. */
                        permitExpiry?: number;
                        /** @description Opt into the two signature EIP-3009 permit flow of approval proxy 3.1+. The authorize step then starts with a MulticallAuthorization signature item (posted to /execute/permits with kind multicall-authorization, no status check) followed by the EIP-3009 authorization item. Without it, EIP-3009 permits keep the single signature flow on the chain's 3.0 contracts. */
                        useMulticallAuthorization?: boolean;
                        /** @description Return protocol data for on-chain intent validation. This includes protocol.v2.orderSignature and may increase quote latency. */
                        includeProtocolData?: boolean;
                        /**
                         * @description Require exact swap contracts on each EVM leg, overriding the App pin. v3 means 3.0. Unavailable versions and incompatible permit flows return 400 instead of falling back. Only supported for swap execution kinds.
                         * @enum {string}
                         */
                        swapContractsVersion?: "v3" | "v3.2";
                        /** @description Use a deposit address when calldata cannot be sent with the origin transaction. In /quote/v2, creation follows the requested trade type. */
                        useDepositAddress?: boolean;
                        /** @description Makes the deposit address one-time use. On /quote/v2, EXACT_OUTPUT addresses are always one-time use. */
                        strict?: boolean;
                        /** @description Slippage tolerance for the swap, if not specified then the slippage tolerance is automatically calculated to avoid front-running. This value is in basis points (1/100th of a percent), e.g. 50 for 0.5% slippage. Must be 0–10000 bps. */
                        slippageTolerance?: string;
                        /** @description Slippage tolerance for destination gas in the event that the deposit occurs after the order deadline, and more gas is required for the solver to execute the destination transaction. Must be 0–10000 bps. */
                        latePaymentSlippageTolerance?: string;
                        appFees?: {
                            /** @description Address that will receive the app fee */
                            recipient?: string;
                            /** @description App fees to be charged for execution in basis points, e.g. 100 = 1% */
                            fee?: string;
                        }[];
                        /** @description If the request involves specifying transactions to be executed during the deposit transaction, an explicit gas limit must be set when requesting the quote */
                        gasLimitForDepositSpecifiedTxs?: number;
                        /** @description Force executing swap requests via the solver (by default, same-chain swap requests are self-executed) */
                        forceSolverExecution?: boolean;
                        /** @description If the sponsor should pay for the fees associated with the request. Includes gas topup amounts. */
                        subsidizeFees?: boolean;
                        /** @description The fee components to sponsor for swap execution kinds. Requires subsidizeFees=true. Defaults to execution, swap, relay, and app when omitted; rent remains user-paid unless explicitly selected. */
                        sponsoredFeeComponents?: ("execution" | "swap" | "relay" | "app" | "rent")[];
                        /** @description The max subsidization amount in USDC decimal format, e.g 1000000 = $1. subsidizeFees must be enabled. The sponsor will cover fees up to this cap and the user pays any remainder. */
                        maxSubsidizationAmount?: string;
                        /** @description The share of each sponsored fee component the sponsor covers, in bps, e.g 10000 = 100% and 2500 = 25%. subsidizeFees must be enabled. Defaults to full coverage when omitted; the user pays the remainder. Applied before maxSubsidizationAmount, which still caps the sponsor's total. */
                        subsidizationBps?: number;
                        /**
                         * @deprecated
                         * @description Deprecated compatibility alias that adds "rent" to sponsoredFeeComponents.
                         */
                        subsidizeRent?: boolean;
                        /** @description Swap sources to include for swap routing. */
                        includedSwapSources?: string[];
                        /** @description Swap sources to exclude for swap routing. */
                        excludedSwapSources?: string[];
                        /** @description Swap sources to include for swap routing on origin. */
                        includedOriginSwapSources?: string[];
                        /** @description Swap sources to include for swap routing on destination. */
                        includedDestinationSwapSources?: string[];
                        /** @description The gas overhead for the origin chain, this is used to calculate the gas fee for the origin chain when the solver is executing a gasless transaction on the origin chain */
                        originGasOverhead?: number;
                        /** @description The payer to be set for deposit transactions on solana. This account must have enough for fees and rent. */
                        depositFeePayer?: string;
                        /** @description Maximum number of hops to use in solana swap routing. Can reduce transaction size. */
                        maxRouteLength?: number;
                        /** @description Prevents certain ATA creation instructions in solana routing */
                        useSharedAccounts?: boolean;
                        /** @description Restricts solana swap routing to routes that are compatible with Jito bundles. Only set this when the swap will be executed inside a Jito bundle. */
                        forJitoBundle?: boolean;
                        /** @description Whether to include compute unit limit instruction for solana origin requests. */
                        includeComputeUnitLimit?: boolean;
                        /** @description Whether to return the solana deposit transaction in the v1 (SIMD-0385) format: no lookup tables, a 4096 byte limit, and the compute budget in `transactionConfig`. Best effort; the returned step data sets `transactionVersion` to 1 when honored. */
                        useV1Transaction?: boolean;
                        /** @description Whether to ignore price impact errors. */
                        overridePriceImpact?: boolean;
                        /** @description Whether to disable preferred swap provider selection. */
                        disableSwapProviderPreference?: boolean;
                        /** @description Whether to disable origin swaps. */
                        disableOriginSwaps?: boolean;
                        /** @description Whether to return an inexecutable quote meant to be used as a preview. */
                        indicativeQuote?: boolean;
                        /** @description The rate to quote at, as 'input:output' (for example '1:0.9996'). Requires an API key or referrer. Applied only on routes that support fixed-rate quotes, where an API key that is not enabled for them is rejected. A quote that is not priced at this rate still succeeds and warnings contains FIXED_RATE_NOT_APPLIED. */
                        fixedRate?: string;
                        /** @description Requester-provided price (output units per input unit, human units) to compare router quotes against. When fastestInPriceRange is enabled for the API key, destination-leg quotes more than 20% below it are skipped. When useRouteRacingOnOrigin is set, it anchors origin swap route selection: routes priced within a fixed band of it (20% below to 50% above) are preferred, and the best route overall is used when none is in the band. The selected route alone sets the expected and minimum output (with slippageTolerance applied to it); the reference price never sets a floor. Expects a positive decimal string such as "0.000131" (scientific notation is not parsed). Deliberately unconstrained by a schema pattern: a malformed or non-positive value, or one sent by a key without the relevant grant, is ignored and the quote is served without a reference price rather than rejected. */
                        referencePrice?: string;
                        /** @description Whether to use route racing for this quote (executing multiple candidate routes on-chain and keeping the best), when the API key is authorized for it. */
                        useRouteRacing?: boolean;
                        /** @description Minimum fill size in USD eligible for route racing. Defaults to 100. Route racing has no maximum fill size. */
                        routeRacingMinUsdSize?: number;
                        /** @description Whether to use route racing for this quote's origin swap (executing multiple candidate routes on-chain and keeping the best), when the API key is authorized for it and the origin chain is configured for route racing. */
                        useRouteRacingOnOrigin?: boolean;
                        /** @description Time-to-live for the quote, in seconds, measured from when the quote was generated. If the request is not filled within this window it is refunded instead of filled. */
                        ttl?: number;
                        /** @description Opt-in queueing: when the destination fill hits temporarily insufficient liquidity, keep retrying it until the queueingTtl window expires (then refund) instead of refunding immediately. Requires queueingTtl. */
                        useQueueing?: boolean;
                        /** @description Queueing window, in seconds, measured from when the quote was generated. While it is open, a useQueueing request that hits insufficient destination liquidity is retried instead of refunded; once it expires the request is refunded. Independent of ttl. Only used together with useQueueing. */
                        queueingTtl?: number;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description A unique identifier for the quote */
                            requestId?: string;
                            /** @description Present when a request parameter was accepted but not applied to the quote, omitted otherwise. The only code today is FIXED_RATE_NOT_APPLIED; more codes may be added. */
                            warnings?: {
                                /** @enum {string} */
                                code: "FIXED_RATE_NOT_APPLIED";
                                message: string;
                            }[];
                            /**
                             * @description An array of steps detailing what needs to be done to complete the bridge or swap. Each step contains a single item, either a signature or a transaction
                             * @example [
                             *       {
                             *         "id": "deposit",
                             *         "action": "Confirm transaction in your wallet",
                             *         "description": "Depositing funds to the relayer to execute the swap for USDC",
                             *         "kind": "transaction",
                             *         "requestId": "0x92b99e6e1ee1deeb9531b5ad7f87091b3d71254b3176de9e8b5f6c6d0bd3a331",
                             *         "items": [
                             *           {
                             *             "status": "incomplete",
                             *             "data": {
                             *               "from": "0x0CccD55A5Ac261Ea29136831eeaA93bfE07f5Db6",
                             *               "to": "0xf70da97812cb96acdf810712aa562db8dfa3dbef",
                             *               "data": "0x00fad611",
                             *               "value": "1000000000000000000",
                             *               "maxFeePerGas": "12205661344",
                             *               "maxPriorityFeePerGas": "2037863396",
                             *               "chainId": 1
                             *             },
                             *             "check": {
                             *               "endpoint": "/intents/status?requestId=0x92b99e6e1ee1deeb9531b5ad7f87091b3d71254b3176de9e8b5f6c6d0bd3a331",
                             *               "method": "GET"
                             *             }
                             *           }
                             *         ]
                             *       }
                             *     ]
                             */
                            steps?: {
                                /**
                                 * @description Unique identifier tied to the step
                                 * @enum {string}
                                 */
                                id: "deposit" | "approve" | "authorize" | "authorize1" | "authorize2" | "swap" | "send";
                                /** @description A call to action for the step */
                                action: string;
                                /** @description A short description of the step and what it entails */
                                description: string;
                                /** @description The kind of step, can either be a transaction or a signature. Transaction steps require submitting a transaction while signature steps require submitting a signature */
                                kind: string;
                                /** @description A unique identifier for this step, tying all related transactions together */
                                requestId?: string;
                                /** @description The deposit address for the bridge request */
                                depositAddress?: string;
                                /** @description The Deposit Address service resource identifier */
                                depositAddressId?: string;
                                /** @description The item to execute for this step. A step always contains exactly one item, matching the kind of the step (transaction or signature). */
                                items: {
                                    /** @description Can either be complete or incomplete, this can be locally controlled once the step item is completed (depending on the kind) and the check object (if returned) has been verified. Once all step items are complete, the bridge is complete */
                                    status?: string;
                                    data?: unknown;
                                    /** @description Details an endpoint and a method you should poll to get confirmation, the endpoint should return a boolean success flag which can be used to determine if the step item is complete */
                                    check?: {
                                        /** @description The endpoint to confirm that the step item was successfully completed */
                                        endpoint?: string;
                                        /** @description The REST method to access the endpoint */
                                        method?: string;
                                    };
                                }[];
                            }[];
                            fees?: {
                                /**
                                 * @description Origin chain gas fee
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                gas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Combination of the relayerGas and relayerService to give you the full relayer fee
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                relayer?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Destination chain gas fee
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                relayerGas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Fees paid to the relay solver, note that this value can be negative (which represents network rewards for moving in a direction that optimizes liquidity distribution)
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                relayerService?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                app?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description The amount of fees for the request that are subsidized by the request sponsor. Does not include deposit origin gas unless it is a permit based deposit.
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                subsidized?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                            };
                            /** @description Granular fee sponsorship details derived from the solver's internal sponsorship resolution. */
                            feeSponsorship?: {
                                /** @description The quote-time sponsorship expectation for the request. */
                                quoted?: {
                                    /** @description The normalized sponsorship buckets selected for this request. */
                                    selectedComponents: ("execution" | "swap" | "relay" | "app" | "rent")[];
                                    /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                    maxSubsidizationAmount?: string;
                                    /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                    subsidizationBps?: number;
                                    /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                    capHit: boolean;
                                    /** @description Per-bucket sponsorship details for the sponsorable fee components. */
                                    components: {
                                        /** @description Execution fee sponsorship details. */
                                        execution: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Swap fee sponsorship details. */
                                        swap: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Relay protocol fee sponsorship details. */
                                        relay: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description App fee sponsorship details. */
                                        app: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Solana ATA rent sponsorship details. */
                                        rent: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                    };
                                    /**
                                     * @description The total amount sponsored for this phase.
                                     * @example {
                                     *       "currency": {
                                     *         "chainId": 8453,
                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                     *         "symbol": "USDC",
                                     *         "name": "USD Coin",
                                     *         "decimals": 6,
                                     *         "metadata": {
                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                     *           "verified": false,
                                     *           "isNative": false
                                     *         }
                                     *       },
                                     *       "amount": "30754920",
                                     *       "amountFormatted": "30.75492",
                                     *       "amountUsd": "30.901612",
                                     *       "minimumAmount": "30454920"
                                     *     }
                                     */
                                    sponsoredTotal: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    };
                                    /**
                                     * @description The total amount the user paid across the sponsorable fee buckets for this phase.
                                     * @example {
                                     *       "currency": {
                                     *         "chainId": 8453,
                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                     *         "symbol": "USDC",
                                     *         "name": "USD Coin",
                                     *         "decimals": 6,
                                     *         "metadata": {
                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                     *           "verified": false,
                                     *           "isNative": false
                                     *         }
                                     *       },
                                     *       "amount": "30754920",
                                     *       "amountFormatted": "30.75492",
                                     *       "amountUsd": "30.901612",
                                     *       "minimumAmount": "30454920"
                                     *     }
                                     */
                                    userPaysTotal: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    };
                                };
                                /** @description The post-solve sponsorship outcome recorded for the request. */
                                actual?: {
                                    /** @description The normalized sponsorship buckets selected for this request. */
                                    selectedComponents: ("execution" | "swap" | "relay" | "app" | "rent")[];
                                    /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                    maxSubsidizationAmount?: string;
                                    /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                    subsidizationBps?: number;
                                    /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                    capHit: boolean;
                                    /** @description Per-bucket sponsorship details for the sponsorable fee components. */
                                    components: {
                                        /** @description Execution fee sponsorship details. */
                                        execution: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Swap fee sponsorship details. */
                                        swap: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Relay protocol fee sponsorship details. */
                                        relay: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description App fee sponsorship details. */
                                        app: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description Solana ATA rent sponsorship details. */
                                        rent: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /**
                                             * @description The full amount charged for this fee bucket.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            total: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket covered by the sponsor.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsored: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The portion of this fee bucket that remained user-paid.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPays: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                    };
                                    /**
                                     * @description The total amount sponsored for this phase.
                                     * @example {
                                     *       "currency": {
                                     *         "chainId": 8453,
                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                     *         "symbol": "USDC",
                                     *         "name": "USD Coin",
                                     *         "decimals": 6,
                                     *         "metadata": {
                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                     *           "verified": false,
                                     *           "isNative": false
                                     *         }
                                     *       },
                                     *       "amount": "30754920",
                                     *       "amountFormatted": "30.75492",
                                     *       "amountUsd": "30.901612",
                                     *       "minimumAmount": "30454920"
                                     *     }
                                     */
                                    sponsoredTotal: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    };
                                    /**
                                     * @description The total amount the user paid across the sponsorable fee buckets for this phase.
                                     * @example {
                                     *       "currency": {
                                     *         "chainId": 8453,
                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                     *         "symbol": "USDC",
                                     *         "name": "USD Coin",
                                     *         "decimals": 6,
                                     *         "metadata": {
                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                     *           "verified": false,
                                     *           "isNative": false
                                     *         }
                                     *       },
                                     *       "amount": "30754920",
                                     *       "amountFormatted": "30.75492",
                                     *       "amountUsd": "30.901612",
                                     *       "minimumAmount": "30454920"
                                     *     }
                                     */
                                    userPaysTotal: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    };
                                    /** @description How much the sponsor ultimately paid, denominated in the sponsor payment currency. */
                                    sponsorPayment?: {
                                        /** @description The sponsor payment amount. */
                                        amount: string;
                                        /** @description The sponsor payment currency address. */
                                        address: string;
                                        /** @description The sponsor payment chain id. */
                                        chainId: number;
                                    };
                                };
                            };
                            /** @description A summary of the swap and what the user should expect to happen given an input */
                            details?: {
                                /** @description The operation that will be performed, possible options are send, swap, wrap, unwrap, bridge */
                                operation?: string;
                                /** @description The address that deposited the funds */
                                sender?: string;
                                /** @description The address that will be receiving the swap output */
                                recipient?: string;
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                currencyIn?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                currencyOut?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                refundCurrency?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                currencyGasTopup?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /** @description The difference between the input and output values, including fees */
                                totalImpact?: {
                                    usd?: string;
                                    percent?: string;
                                };
                                /** @description The impact of the swap, not factoring in fees */
                                swapImpact?: {
                                    usd?: string;
                                    percent?: string;
                                };
                                expandedPriceImpact?: {
                                    /** @description Cost to execute swap or bridge depending on available liquidity. This value can be negative (representing network rewards for improving liquidity distribution) */
                                    swap?: {
                                        usd?: string;
                                    };
                                    /** @description Fees paid to cover transaction execution costs */
                                    execution?: {
                                        usd?: string;
                                    };
                                    /** @description Fees paid to the protocol */
                                    relay?: {
                                        usd?: string;
                                    };
                                    /** @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app */
                                    app?: {
                                        usd?: string;
                                    };
                                    /** @description Fees paid by a sponsor for this request */
                                    sponsored?: {
                                        usd?: string;
                                    };
                                };
                                /** @description The swap rate which is equal to 1 input unit in the output unit, e.g. 1 USDC -> x ETH. This value can fluctuate based on gas and fees. */
                                rate?: string;
                                slippageTolerance?: {
                                    /** @description The total slippage tolerance applied to the order, in basis points (1/100th of a percent), e.g. 50 for 0.5% slippage. The origin and destination breakdowns are alternative allocations of this budget and are not additive. */
                                    total?: string;
                                    /** @description The slippage tolerance on the origin chain swap */
                                    origin?: {
                                        usd?: string;
                                        value?: string;
                                        percent?: string;
                                    };
                                    /** @description The slippage tolerance on the destination chain swap */
                                    destination?: {
                                        usd?: string;
                                        value?: string;
                                        percent?: string;
                                    };
                                };
                                /** @description Estimated swap time in seconds */
                                timeEstimate?: number;
                                /** @description The user's balance in the given currency on the origin chain */
                                userBalance?: string;
                                /** @description Whether the rate for the quote is fixed or dynamic (swap on origin/destination). Always true when operation is send. It does not report whether a requested fixedRate was applied; warnings does. */
                                isFixedRate?: boolean;
                                /** @description The USD cost of the fixed rate vs market rate. Positive means the fixed rate is worse than market (user pays premium), negative means better (user benefits). Only present for fixed rate quotes. */
                                fixedRateFee?: {
                                    usd?: string;
                                };
                                route?: {
                                    /** @description The route taken for the origin chain swap */
                                    origin?: {
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        inputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        outputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        router?: string;
                                        includedSwapSources?: string[];
                                    };
                                    /** @description The route taken for the origin chain swap */
                                    destination?: {
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        inputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        outputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        router?: string;
                                        includedSwapSources?: string[];
                                    };
                                };
                            };
                            /** @description Protocol information for the quote */
                            protocol?: {
                                v2?: {
                                    /** @description The underlying protocol order id */
                                    orderId?: string;
                                    /**
                                     * @description The protocol hub type. Always 'onchain' for the public protocol contract. Mirrors the requests/v3 protocol block.
                                     * @enum {string}
                                     */
                                    hubType?: "onchain";
                                    /** @description The underlying protocol order data */
                                    orderData?: unknown;
                                    /** @description Solver's ECDSA signature over the orderId, returned when includeProtocolData is set. Use ecrecover to verify the commitment on-chain. */
                                    orderSignature?: string;
                                    /** @description The details for the depository payment */
                                    paymentDetails?: {
                                        /** @description The protocol chain id for the payment */
                                        chainId?: string;
                                        /** @description The depository address */
                                        depository?: string;
                                        /** @description The currency of the payment */
                                        currency?: string;
                                        /** @description The amount of the payment */
                                        amount?: string;
                                    };
                                };
                            };
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                            errorData?: string;
                            requestId?: string;
                            approxSimulatedBlock?: number;
                            failedCallData?: {
                                from?: string;
                                to?: string;
                                data?: string;
                                value?: string;
                            };
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                429: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            successor?: string;
                            migrationGuide?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                            requestId?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/quote/v3": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description API key. Alternatively, authenticate with an API session bearer token. */
                    "x-api-key"?: string;
                    /** @description API session bearer token. */
                    authorization?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /**
                         * @description Address that is depositing funds on the origin chain and submitting transactions or signatures
                         * @example 0x03508bb71268bba25ecacc8f620e01866650532c
                         */
                        user: string;
                        /** @description Address that is receiving the funds on the destination chain, if not specified then this will default to the user address */
                        recipient?: string;
                        /** @example 8453 */
                        originChainId: number;
                        /** @example 10 */
                        destinationChainId: number;
                        /** @example 0x0000000000000000000000000000000000000000 */
                        originCurrency: string;
                        /** @example 0x0000000000000000000000000000000000000000 */
                        destinationCurrency: string;
                        /** @description Preferred solver fill currency address on the destination chain. Falls back to default routing when the preference is not routeable. */
                        preferredSolverFillCurrency?: string;
                        /** @description Preferred solver deposit currency address on the origin chain. Falls back to default routing when the preference is not routeable. */
                        preferredSolverDepositCurrency?: string;
                        /**
                         * @description Amount to swap as the base amount (can be switched to exact input/output using the dedicated flag), denoted in the smallest unit of the specified currency (e.g., wei for ETH)
                         * @example 1000000000000000000
                         */
                        amount: string;
                        /**
                         * @description Whether to use the amount as the output or the input for the basis of the swap
                         * @example EXACT_INPUT
                         * @enum {string}
                         */
                        tradeType: "EXACT_INPUT" | "EXACT_OUTPUT" | "EXPECTED_OUTPUT";
                        txs?: {
                            to: string;
                            value: string;
                            data: string;
                            originalTxValue?: string;
                        }[];
                        /** @description Total gas limit for the destination chain call transactions */
                        txsGasLimit?: number;
                        /** @description Authorization list for EIP-7702 transactions to be executed on destination chain */
                        authorizationList?: {
                            chainId: number;
                            address: string;
                            nonce: number;
                            yParity: number;
                            r: string;
                            s: string;
                        }[];
                        /** @description Additional data needed for specific routes */
                        additionalData?: {
                            /** @description If the request originates from Bitcoin and the user is a P2SH address, the public key is needed to be able to generate the transaction data */
                            userPublicKey?: string;
                        };
                        referrer?: string;
                        referrerAddress?: string;
                        /** @description Address to send the refund to in the case of failure, if not specified then the recipient address or user address is used */
                        refundTo?: string;
                        /** @description Origin-chain address used for deposit-address fund recovery. Requires useDepositAddress=true. */
                        recoveryAddress?: string;
                        /**
                         * @deprecated
                         * @description Always refund on the origin chain in case of any issues
                         */
                        refundOnOrigin?: boolean;
                        /** @description If set, the destination fill will include a gas topup to the recipient (only supported for EVM chains if the requested currency is not the gas currency on the destination chain) */
                        topupGas?: boolean;
                        /** @description The destination gas topup amount in USD with 6 decimal places, e.g. 100000 = $0.10 and 1000000 = $1. Ignored unless topupGas is true. Defaults to 2000000 ($2). */
                        topupGasAmount?: string;
                        /**
                         * @description Enabling will send any swap surplus when doing exact output operations to the solver EOA, otherwise it will be swept to the recipient
                         * @default false
                         */
                        enableTrueExactOutput?: boolean;
                        /**
                         * @description Enable this to avoid direct transfers to the depository (only relevant for EVM and v2 protocol flow)
                         * @default true
                         */
                        explicitDeposit?: boolean;
                        /** @description Enable this to use permit (eip3009) when bridging, only works on supported currency such as usdc */
                        usePermit?: boolean;
                        /** @description How long the permit remains valid, in seconds: an integer from 60 to 86399, or 0 for the default of 600 (10 minutes), which also applies when omitted. Use at least 120, since some permits take several minutes to land. */
                        permitExpiry?: number;
                        /** @description Opt into the two signature EIP-3009 permit flow of approval proxy 3.1+. The authorize step then starts with a MulticallAuthorization signature item (posted to /execute/permits with kind multicall-authorization, no status check) followed by the EIP-3009 authorization item. Without it, EIP-3009 permits keep the single signature flow on the chain's 3.0 contracts. */
                        useMulticallAuthorization?: boolean;
                        /** @description Return protocol data for on-chain intent validation. This includes protocol.v2.orderSignature and may increase quote latency. */
                        includeProtocolData?: boolean;
                        /**
                         * @description Require exact swap contracts on each EVM leg, overriding the App pin. v3 means 3.0. Unavailable versions and incompatible permit flows return 400 instead of falling back. Only supported for swap execution kinds.
                         * @enum {string}
                         */
                        swapContractsVersion?: "v3" | "v3.2";
                        /** @description Use a deposit address when calldata cannot be sent with the origin transaction. In /quote/v2, creation follows the requested trade type. */
                        useDepositAddress?: boolean;
                        /** @description Makes the deposit address one-time use. On /quote/v2, EXACT_OUTPUT addresses are always one-time use. */
                        strict?: boolean;
                        /** @description Slippage tolerance for the swap, if not specified then the slippage tolerance is automatically calculated to avoid front-running. This value is in basis points (1/100th of a percent), e.g. 50 for 0.5% slippage. Must be 0–10000 bps. */
                        slippageTolerance?: string;
                        /** @description Slippage tolerance for destination gas in the event that the deposit occurs after the order deadline, and more gas is required for the solver to execute the destination transaction. Must be 0–10000 bps. */
                        latePaymentSlippageTolerance?: string;
                        appFees?: {
                            /** @description Address that will receive the app fee */
                            recipient?: string;
                            /** @description App fees to be charged for execution in basis points, e.g. 100 = 1% */
                            fee: string;
                        }[];
                        /** @description If the request involves specifying transactions to be executed during the deposit transaction, an explicit gas limit must be set when requesting the quote */
                        gasLimitForDepositSpecifiedTxs?: number;
                        /** @description Force executing swap requests via the solver (by default, same-chain swap requests are self-executed) */
                        forceSolverExecution?: boolean;
                        /** @description If the sponsor should pay for the fees associated with the request. Includes gas topup amounts. */
                        subsidizeFees?: boolean;
                        /** @description The fee components to sponsor for swap execution kinds. Requires subsidizeFees=true. Defaults to execution, swap, platform, and app when omitted; rent remains user-paid unless explicitly selected. Use platform, not the legacy relay name. */
                        sponsoredFeeComponents?: ("execution" | "swap" | "platform" | "app" | "rent")[];
                        /** @description The max subsidization amount in USDC decimal format, e.g 1000000 = $1. subsidizeFees must be enabled. The sponsor will cover fees up to this cap and the user pays any remainder. */
                        maxSubsidizationAmount?: string;
                        /** @description The share of each sponsored fee component the sponsor covers, in bps, e.g 10000 = 100% and 2500 = 25%. subsidizeFees must be enabled. Defaults to full coverage when omitted; the user pays the remainder. Applied before maxSubsidizationAmount, which still caps the sponsor's total. */
                        subsidizationBps?: number;
                        /**
                         * @deprecated
                         * @description Deprecated compatibility alias that adds "rent" to sponsoredFeeComponents. When true, requires subsidizeFees=true.
                         */
                        subsidizeRent?: boolean;
                        /** @description Swap sources to include for swap routing. */
                        includedSwapSources?: string[];
                        /** @description Swap sources to exclude for swap routing. */
                        excludedSwapSources?: string[];
                        /** @description Swap sources to include for swap routing on origin. */
                        includedOriginSwapSources?: string[];
                        /** @description Swap sources to include for swap routing on destination. */
                        includedDestinationSwapSources?: string[];
                        /** @description The gas overhead for the origin chain, this is used to calculate the gas fee for the origin chain when the solver is executing a gasless transaction on the origin chain */
                        originGasOverhead?: number;
                        /** @description The payer to be set for deposit transactions on solana. This account must have enough for fees and rent. */
                        depositFeePayer?: string;
                        /** @description Maximum number of hops to use in solana swap routing. Can reduce transaction size. */
                        maxRouteLength?: number;
                        /** @description Prevents certain ATA creation instructions in solana routing */
                        useSharedAccounts?: boolean;
                        /** @description Restricts solana swap routing to routes that are compatible with Jito bundles. Only set this when the swap will be executed inside a Jito bundle. */
                        forJitoBundle?: boolean;
                        /** @description Whether to include compute unit limit instruction for solana origin requests. */
                        includeComputeUnitLimit?: boolean;
                        /** @description Whether to return the solana deposit transaction in the v1 (SIMD-0385) format: no lookup tables, a 4096 byte limit, and the compute budget in `transactionConfig`. Best effort; the returned step data sets `transactionVersion` to 1 when honored. */
                        useV1Transaction?: boolean;
                        /** @description Whether to ignore price impact errors. */
                        overridePriceImpact?: boolean;
                        /** @description Whether to disable preferred swap provider selection. */
                        disableSwapProviderPreference?: boolean;
                        /** @description Whether to disable origin swaps. */
                        disableOriginSwaps?: boolean;
                        /** @description Whether to return an inexecutable quote meant to be used as a preview. */
                        indicativeQuote?: boolean;
                        /** @description The rate to quote at, as 'input:output' (for example '1:0.9996'). Requires an API key or referrer. Applied only on routes that support fixed-rate quotes, where an API key that is not enabled for them is rejected. A quote that is not priced at this rate still succeeds and warnings contains FIXED_RATE_NOT_APPLIED. */
                        fixedRate?: string;
                        /** @description Requester-provided price (output units per input unit, human units) to compare router quotes against. When fastestInPriceRange is enabled for the API key, destination-leg quotes more than 20% below it are skipped. When useRouteRacingOnOrigin is set, it anchors origin swap route selection: routes priced within a fixed band of it (20% below to 50% above) are preferred, and the best route overall is used when none is in the band. The selected route alone sets the expected and minimum output (with slippageTolerance applied to it); the reference price never sets a floor. Expects a positive decimal string such as "0.000131" (scientific notation is not parsed). Deliberately unconstrained by a schema pattern: a malformed or non-positive value, or one sent by a key without the relevant grant, is ignored and the quote is served without a reference price rather than rejected. */
                        referencePrice?: string;
                        /** @description Whether to use route racing for this quote (executing multiple candidate routes on-chain and keeping the best), when the API key is authorized for it. */
                        useRouteRacing?: boolean;
                        /** @description Minimum fill size in USD eligible for route racing. Defaults to 100. Route racing has no maximum fill size. */
                        routeRacingMinUsdSize?: number;
                        /** @description Whether to use route racing for this quote's origin swap (executing multiple candidate routes on-chain and keeping the best), when the API key is authorized for it and the origin chain is configured for route racing. */
                        useRouteRacingOnOrigin?: boolean;
                        /** @description Time-to-live for the quote, in seconds, measured from when the quote was generated. If the request is not filled within this window it is refunded instead of filled. */
                        ttl?: number;
                        useCustomRpcForSubmission?: boolean;
                        /** @description Opt-in queueing: when the destination fill hits temporarily insufficient liquidity, keep retrying it until the queueingTtl window expires (then refund) instead of refunding immediately. Requires queueingTtl. */
                        useQueueing?: boolean;
                        /** @description Queueing window, in seconds, measured from when the quote was generated. While it is open, a useQueueing request that hits insufficient destination liquidity is retried instead of refunded; once it expires the request is refunded. Independent of ttl. Only used together with useQueueing. */
                        queueingTtl?: number;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            requestId: string;
                            /** @description Present when a requested fixedRate was not applied, omitted otherwise. More warning codes may be added. */
                            warnings?: {
                                /** @enum {string} */
                                code: "FIXED_RATE_NOT_APPLIED";
                                message: string;
                            }[];
                            steps: {
                                /** @description Step kind identifier; IDs may repeat. Execute steps in array order. */
                                id: string;
                                action: string;
                                description: string;
                                kind: string;
                                status: string;
                                data?: unknown;
                                depositAddress?: {
                                    address?: string;
                                    /** @enum {string} */
                                    type?: "strict" | "open";
                                    depositor?: string | null;
                                    depositTxHash?: string | null;
                                    /** @description Origin-chain address that can recover deposit-address funds if the recipient wallet is later blocked. Null when not specified. */
                                    recoveryAddress?: string | null;
                                } | null;
                                depositAddressId?: string;
                                check?: {
                                    endpoint: string;
                                    /** @enum {string} */
                                    method: "GET";
                                };
                            }[];
                            fees: {
                                /** @description Cost to execute a swap or bridge depending on available liquidity. Negative USD values represent costs; positive USD values represent network rewards for improving liquidity distribution. */
                                swap: {
                                    usd: string | null;
                                    amount: string | null;
                                    amountFormatted: string | null;
                                };
                                /** @description Fees paid to cover transaction execution costs */
                                execution: {
                                    usd: string | null;
                                    amount: string | null;
                                    amountFormatted: string | null;
                                };
                                /** @description Fees paid to the protocol */
                                platform: {
                                    usd: string | null;
                                    amount: string | null;
                                    amountFormatted: string | null;
                                };
                                /** @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app */
                                app: {
                                    usd: string | null;
                                    amount: string | null;
                                    amountFormatted: string | null;
                                };
                                /** @description Fees paid by a sponsor for this request */
                                sponsored: {
                                    usd: string | null;
                                    amount: string | null;
                                    amountFormatted: string | null;
                                };
                                currency: {
                                    chainId?: number;
                                    address?: string;
                                    symbol?: string;
                                    name?: string;
                                    decimals?: number;
                                    metadata?: {
                                        logoURI?: string;
                                        verified?: boolean;
                                        isNative?: boolean;
                                        /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                        rwa?: {
                                            /**
                                             * @description Kind of asset the token represents, or null when unknown.
                                             * @enum {string|null}
                                             */
                                            assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                            /** @description Issuer of the tokenized asset, or null when unknown. */
                                            issuer?: string | null;
                                        } | null;
                                    };
                                };
                            };
                            /** @description Estimated origin gas paid separately by the wallet, including required approvals. Omitted when the amount is zero or the solver pays origin gas through execution fees. */
                            originGas?: {
                                currency?: {
                                    chainId?: number;
                                    address?: string;
                                    symbol?: string;
                                    name?: string;
                                    decimals?: number;
                                    metadata?: {
                                        logoURI?: string;
                                        verified?: boolean;
                                        isNative?: boolean;
                                        /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                        rwa?: {
                                            /**
                                             * @description Kind of asset the token represents, or null when unknown.
                                             * @enum {string|null}
                                             */
                                            assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                            /** @description Issuer of the tokenized asset, or null when unknown. */
                                            issuer?: string | null;
                                        } | null;
                                    };
                                };
                                amount?: string;
                                amountFormatted?: string;
                                /** @description USD valuation, or null when unavailable. A zero valuation for a nonzero token amount is treated as unavailable; zero token amounts retain their zero USD valuation. */
                                amountUsd?: string | null;
                                minimumAmount?: string;
                            };
                            /** @description Granular fee sponsorship details derived from the solver's internal sponsorship resolution. */
                            feeSponsorship?: {
                                /** @description The quote-time sponsorship expectation for the request. */
                                quoted?: {
                                    /** @description The normalized sponsorship buckets selected for this request. */
                                    selectedComponents: ("execution" | "swap" | "platform" | "app" | "rent")[];
                                    /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                    maxSubsidizationAmount?: string;
                                    /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                    subsidizationBps?: number;
                                    /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                    capHit: boolean;
                                    /** @description Per-bucket sponsorship details for the five sponsorable fee components. */
                                    components: {
                                        /** @description Execution fee sponsorship details. */
                                        execution: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                        /** @description Swap fee sponsorship details. */
                                        swap: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                        /** @description Platform fee sponsorship details. */
                                        platform: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                        /** @description App fee sponsorship details. */
                                        app: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                        /** @description Solana ATA rent sponsorship details. */
                                        rent: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                    };
                                    /** @description The total amount sponsored for this phase. */
                                    sponsoredTotal: {
                                        amount?: string | null;
                                        amountFormatted?: string | null;
                                        amountUsd?: string | null;
                                        minimumAmount?: string | null;
                                    };
                                    /** @description The total amount the user paid across the sponsorable fee buckets for this phase. */
                                    userPaysTotal: {
                                        amount?: string | null;
                                        amountFormatted?: string | null;
                                        amountUsd?: string | null;
                                        minimumAmount?: string | null;
                                    };
                                };
                                /** @description The post-solve sponsorship outcome recorded for the request. */
                                actual?: {
                                    /** @description The normalized sponsorship buckets selected for this request. */
                                    selectedComponents: ("execution" | "swap" | "platform" | "app" | "rent")[];
                                    /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                    maxSubsidizationAmount?: string;
                                    /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                    subsidizationBps?: number;
                                    /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                    capHit: boolean;
                                    /** @description Per-bucket sponsorship details for the five sponsorable fee components. */
                                    components: {
                                        /** @description Execution fee sponsorship details. */
                                        execution: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                        /** @description Swap fee sponsorship details. */
                                        swap: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                        /** @description Platform fee sponsorship details. */
                                        platform: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                        /** @description App fee sponsorship details. */
                                        app: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                        /** @description Solana ATA rent sponsorship details. */
                                        rent: {
                                            /** @description Whether this fee bucket was selected for sponsorship. */
                                            selected: boolean;
                                            /** @description The full amount charged for this fee bucket. */
                                            total: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket covered by the sponsor. */
                                            sponsored: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The portion of this fee bucket that remained user-paid. */
                                            userPays: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                    };
                                    /** @description The total amount sponsored for this phase. */
                                    sponsoredTotal: {
                                        amount?: string | null;
                                        amountFormatted?: string | null;
                                        amountUsd?: string | null;
                                        minimumAmount?: string | null;
                                    };
                                    /** @description The total amount the user paid across the sponsorable fee buckets for this phase. */
                                    userPaysTotal: {
                                        amount?: string | null;
                                        amountFormatted?: string | null;
                                        amountUsd?: string | null;
                                        minimumAmount?: string | null;
                                    };
                                    /** @description How much the sponsor ultimately paid, denominated in the sponsor payment currency. */
                                    sponsorPayment?: {
                                        /** @description The sponsor payment amount. */
                                        amount: string;
                                        /** @description The sponsor payment currency address. */
                                        address: string;
                                        /** @description The sponsor payment chain id. */
                                        chainId: number;
                                    };
                                };
                                /** @description The currency in which all sponsorship amounts are denominated. Shared across all nested amount objects. */
                                currency?: {
                                    chainId?: number;
                                    address?: string;
                                    symbol?: string;
                                    name?: string;
                                    decimals?: number;
                                    metadata?: {
                                        logoURI?: string;
                                        verified?: boolean;
                                        isNative?: boolean;
                                    };
                                };
                            };
                            /** @description A summary of the swap and what the user should expect to happen given an input */
                            details: {
                                /** @description The operation that will be performed, possible options are send, swap, wrap, unwrap, bridge */
                                operation?: string;
                                /** @description The address that deposited the funds */
                                sender?: string;
                                /** @description The address that will be receiving the swap output */
                                recipient?: string;
                                currencyIn?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                            /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                            rwa?: {
                                                /**
                                                 * @description Kind of asset the token represents, or null when unknown.
                                                 * @enum {string|null}
                                                 */
                                                assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                                /** @description Issuer of the tokenized asset, or null when unknown. */
                                                issuer?: string | null;
                                            } | null;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    /** @description USD valuation, or null when unavailable. A zero valuation for a nonzero token amount is treated as unavailable; zero token amounts retain their zero USD valuation. */
                                    amountUsd?: string | null;
                                    minimumAmount?: string;
                                };
                                currencyOut?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                            /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                            rwa?: {
                                                /**
                                                 * @description Kind of asset the token represents, or null when unknown.
                                                 * @enum {string|null}
                                                 */
                                                assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                                /** @description Issuer of the tokenized asset, or null when unknown. */
                                                issuer?: string | null;
                                            } | null;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    /** @description USD valuation, or null when unavailable. A zero valuation for a nonzero token amount is treated as unavailable; zero token amounts retain their zero USD valuation. */
                                    amountUsd?: string | null;
                                    minimumAmount?: string;
                                };
                                refundCurrency?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                            /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                            rwa?: {
                                                /**
                                                 * @description Kind of asset the token represents, or null when unknown.
                                                 * @enum {string|null}
                                                 */
                                                assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                                /** @description Issuer of the tokenized asset, or null when unknown. */
                                                issuer?: string | null;
                                            } | null;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    /** @description USD valuation, or null when unavailable. A zero valuation for a nonzero token amount is treated as unavailable; zero token amounts retain their zero USD valuation. */
                                    amountUsd?: string | null;
                                    minimumAmount?: string;
                                };
                                currencyGasTopup?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                            /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                            rwa?: {
                                                /**
                                                 * @description Kind of asset the token represents, or null when unknown.
                                                 * @enum {string|null}
                                                 */
                                                assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                                /** @description Issuer of the tokenized asset, or null when unknown. */
                                                issuer?: string | null;
                                            } | null;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    /** @description USD valuation, or null when unavailable. A zero valuation for a nonzero token amount is treated as unavailable; zero token amounts retain their zero USD valuation. */
                                    amountUsd?: string | null;
                                    minimumAmount?: string;
                                };
                                /** @description The difference between the input and output values, including fees. Null when either input or output USD valuation is unavailable. */
                                totalImpact?: {
                                    usd?: string;
                                    percent?: string;
                                } | null;
                                /** @description The impact of the swap, not factoring in fees. Null when either input or output USD valuation is unavailable. */
                                swapImpact?: {
                                    usd?: string;
                                    percent?: string;
                                } | null;
                                /** @description The swap rate which is equal to 1 input unit in the output unit, e.g. 1 USDC -> x ETH. This value can fluctuate based on gas and fees. */
                                rate?: string;
                                slippageTolerance?: {
                                    /** @description The total slippage tolerance applied to the order, in basis points (1/100th of a percent), e.g. 50 for 0.5% slippage. The origin and destination breakdowns are alternative allocations of this budget and are not additive. */
                                    total?: string;
                                    /** @description The slippage tolerance on the origin chain swap */
                                    origin?: {
                                        usd?: string;
                                        value?: string;
                                        percent?: string;
                                    };
                                    /** @description The slippage tolerance on the destination chain swap */
                                    destination?: {
                                        usd?: string;
                                        value?: string;
                                        percent?: string;
                                    };
                                };
                                /** @description Estimated swap time in seconds */
                                timeEstimate?: number;
                                /** @description The user's balance in the given currency on the origin chain */
                                userBalance?: string;
                                /** @description Whether the rate for the quote is fixed or dynamic (swap on origin/destination). Always true for sends. It does not report whether a requested fixedRate was applied; warnings does. */
                                isFixedRate?: boolean;
                                /** @description The USD cost of the fixed rate vs market rate. Positive means the fixed rate is worse than market (user pays premium), negative means better (user benefits). Only present for fixed rate quotes. */
                                fixedRateFee?: {
                                    usd?: string;
                                };
                                route?: {
                                    /** @description The route taken for the origin chain swap */
                                    origin?: {
                                        inputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                    /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                                    rwa?: {
                                                        /**
                                                         * @description Kind of asset the token represents, or null when unknown.
                                                         * @enum {string|null}
                                                         */
                                                        assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                                        /** @description Issuer of the tokenized asset, or null when unknown. */
                                                        issuer?: string | null;
                                                    } | null;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            /** @description USD valuation, or null when unavailable. A zero valuation for a nonzero token amount is treated as unavailable; zero token amounts retain their zero USD valuation. */
                                            amountUsd?: string | null;
                                            minimumAmount?: string;
                                        };
                                        outputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                    /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                                    rwa?: {
                                                        /**
                                                         * @description Kind of asset the token represents, or null when unknown.
                                                         * @enum {string|null}
                                                         */
                                                        assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                                        /** @description Issuer of the tokenized asset, or null when unknown. */
                                                        issuer?: string | null;
                                                    } | null;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            /** @description USD valuation, or null when unavailable. A zero valuation for a nonzero token amount is treated as unavailable; zero token amounts retain their zero USD valuation. */
                                            amountUsd?: string | null;
                                            minimumAmount?: string;
                                        };
                                        router?: string;
                                        includedSwapSources?: string[];
                                    };
                                    /** @description The route taken for the origin chain swap */
                                    destination?: {
                                        inputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                    /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                                    rwa?: {
                                                        /**
                                                         * @description Kind of asset the token represents, or null when unknown.
                                                         * @enum {string|null}
                                                         */
                                                        assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                                        /** @description Issuer of the tokenized asset, or null when unknown. */
                                                        issuer?: string | null;
                                                    } | null;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            /** @description USD valuation, or null when unavailable. A zero valuation for a nonzero token amount is treated as unavailable; zero token amounts retain their zero USD valuation. */
                                            amountUsd?: string | null;
                                            minimumAmount?: string;
                                        };
                                        outputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                    /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                                    rwa?: {
                                                        /**
                                                         * @description Kind of asset the token represents, or null when unknown.
                                                         * @enum {string|null}
                                                         */
                                                        assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                                        /** @description Issuer of the tokenized asset, or null when unknown. */
                                                        issuer?: string | null;
                                                    } | null;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            /** @description USD valuation, or null when unavailable. A zero valuation for a nonzero token amount is treated as unavailable; zero token amounts retain their zero USD valuation. */
                                            amountUsd?: string | null;
                                            minimumAmount?: string;
                                        };
                                        router?: string;
                                        includedSwapSources?: string[];
                                    };
                                };
                            };
                            /** @description Protocol information for the quote */
                            protocol?: {
                                v2?: {
                                    /** @description The underlying protocol order id */
                                    orderId?: string;
                                    /**
                                     * @description The protocol hub type. Always 'onchain' for the public protocol contract. Mirrors the requests/v3 protocol block.
                                     * @enum {string}
                                     */
                                    hubType?: "onchain";
                                    /** @description The underlying protocol order data */
                                    orderData?: unknown;
                                    /** @description Solver's ECDSA signature over the orderId, returned when includeProtocolData is set. Use ecrecover to verify the commitment on-chain. */
                                    orderSignature?: string;
                                    /** @description The details for the depository payment */
                                    paymentDetails?: {
                                        /** @description The protocol chain identifier for the payment, such as ethereum or base */
                                        chainId?: string;
                                        /** @description The depository address */
                                        depository?: string;
                                        /** @description The currency of the payment */
                                        currency?: string;
                                        /** @description The amount of the payment */
                                        amount?: string;
                                    };
                                };
                            };
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                403: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                415: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                429: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                503: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                            requestId?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/price": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @deprecated */
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /** @description Address that is depositing funds on the origin chain and submitting transactions or signatures */
                        user: string;
                        /** @description Address that is receiving the funds on the destination chain, if not specified then this will default to the user address */
                        recipient?: string;
                        originChainId: number;
                        destinationChainId: number;
                        originCurrency: string;
                        destinationCurrency: string;
                        /** @description Amount to swap as the base amount (can be switched to exact input/output using the dedicated flag), denoted in the smallest unit of the specified currency (e.g., wei for ETH) */
                        amount: string;
                        /**
                         * @description Whether to use the amount as the output or the input for the basis of the swap
                         * @enum {string}
                         */
                        tradeType: "EXACT_INPUT" | "EXACT_OUTPUT" | "EXPECTED_OUTPUT";
                        txs?: {
                            to?: string;
                            value?: string;
                            data?: string;
                        }[];
                        referrer?: string;
                        /** @description Address to send the refund to in the case of failure, if not specified then the recipient address or user address is used */
                        refundTo?: string;
                        /**
                         * @deprecated
                         * @description Always refund on the origin chain in case of any issues
                         */
                        refundOnOrigin?: boolean;
                        /**
                         * @deprecated
                         * @description Deprecated: canonical+ bridging has been removed and this flag is ignored
                         */
                        useExternalLiquidity?: boolean;
                        /**
                         * @deprecated
                         * @description Deprecated: fallback routes have been removed and this flag is ignored
                         */
                        useFallbacks?: boolean;
                        /** @description Enable this to use permit (eip3009) when bridging, only works on supported currency such as usdc */
                        usePermit?: boolean;
                        /** @description Enable this to use a deposit address when bridging, in scenarios where calldata cannot be sent alongside the transaction. only works on native currency bridges. */
                        useDepositAddress?: boolean;
                        /** @description Slippage tolerance for the swap, if not specified then the slippage tolerance is automatically calculated to avoid front-running. This value is in basis points (1/100th of a percent), e.g. 50 for 0.5% slippage. Must be 0–10000 bps. */
                        slippageTolerance?: string;
                        appFees?: {
                            /** @description Address that will receive the app fee */
                            recipient?: string;
                            /** @description App fees to be charged for execution in basis points, e.g. 100 = 1% */
                            fee?: string;
                        }[];
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            fees?: {
                                /**
                                 * @description Origin chain gas fee
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                gas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Combination of the relayerGas and relayerService to give you the full relayer fee
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                relayer?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Destination chain gas fee
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                relayerGas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Fees paid to the relay solver, note that this value can be negative (which represents network rewards for moving in a direction that optimizes liquidity distribution)
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                relayerService?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                app?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @description The amount of fees for the request that are subsidized by the request sponsor. Does not include deposit origin gas unless it is a permit based deposit.
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                subsidized?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                            };
                            /** @description A summary of the swap and what the user should expect to happen given an input */
                            details?: {
                                /** @description The operation that will be performed, possible options are send, swap, wrap, unwrap, bridge */
                                operation?: string;
                                /** @description The address that deposited the funds */
                                sender?: string;
                                /** @description The address that will be receiving the swap output */
                                recipient?: string;
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                currencyIn?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /**
                                 * @example {
                                 *       "currency": {
                                 *         "chainId": 8453,
                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                 *         "symbol": "USDC",
                                 *         "name": "USD Coin",
                                 *         "decimals": 6,
                                 *         "metadata": {
                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                 *           "verified": false,
                                 *           "isNative": false
                                 *         }
                                 *       },
                                 *       "amount": "30754920",
                                 *       "amountFormatted": "30.75492",
                                 *       "amountUsd": "30.901612",
                                 *       "minimumAmount": "30454920"
                                 *     }
                                 */
                                currencyOut?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                /** @description The difference between the input and output values, including fees */
                                totalImpact?: {
                                    usd?: string;
                                    percent?: string;
                                };
                                /** @description The impact of the swap, not factoring in fees */
                                swapImpact?: {
                                    usd?: string;
                                    percent?: string;
                                };
                                /** @description The swap rate which is equal to 1 input unit in the output unit, e.g. 1 USDC -> x ETH. This value can fluctuate based on gas and fees. */
                                rate?: string;
                                slippageTolerance?: {
                                    /** @description The total slippage tolerance applied to the order, in basis points (1/100th of a percent), e.g. 50 for 0.5% slippage. The origin and destination breakdowns are alternative allocations of this budget and are not additive. */
                                    total?: string;
                                    /** @description The slippage tolerance on the origin chain swap */
                                    origin?: {
                                        usd?: string;
                                        value?: string;
                                        percent?: string;
                                    };
                                    /** @description The slippage tolerance on the destination chain swap */
                                    destination?: {
                                        usd?: string;
                                        value?: string;
                                        percent?: string;
                                    };
                                };
                                /** @description Estimated swap time in seconds */
                                timeEstimate?: number;
                                /** @description The user's balance in the given currency on the origin chain */
                                userBalance?: string;
                            };
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                            errorData?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/execute": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header: {
                    /** @description Required API key for authentication. Contact the team for getting an API Key */
                    "x-api-key": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /**
                         * @description The kind of gasless transaction to execute. Currently supported: rawCalls
                         * @enum {string}
                         */
                        executionKind: "rawCalls";
                        /** @description Raw call parameters for the gasless transaction */
                        data: {
                            /** @description Chain ID of the EVM network */
                            chainId: number;
                            /** @description Address of the contract to call */
                            to: string;
                            /** @description Encoded function call data */
                            data: string;
                            /** @description ETH value to send with the call (in wei) */
                            value: string;
                            /** @description Authorization list for EIP-7702 transactions to be executed on destination chain */
                            authorizationList?: {
                                chainId: number;
                                address: string;
                                nonce: number;
                                yParity: number;
                                r: string;
                                s: string;
                            }[];
                        };
                        /** @description Options related to gas fee sponsorship, app referrer and destination calls */
                        executionOptions: {
                            /** @description The referrer of the app which is executing the gasless transaction */
                            referrer?: string;
                            /** @description If the app should pay for the fees associated with the request */
                            subsidizeFees: boolean;
                            /** @description Destination execution data for the gasless transaction */
                            destinationChainExecutionData?: {
                                /** @description Calls to be executed on the destination chain */
                                calls: {
                                    to?: string;
                                    value?: string;
                                    data?: string;
                                }[];
                                /** @description Authorization list for EIP-7702 transactions to be executed on destination chain */
                                authorizationList?: {
                                    chainId: number;
                                    address: string;
                                    nonce: number;
                                    yParity: number;
                                    r: string;
                                    s: string;
                                }[];
                            };
                        };
                        /** @description The request ID of the gasless transaction to execute */
                        requestId?: string;
                    };
                };
            };
            responses: {
                /** @description Transaction successfully queued for execution */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example Transaction submitted */
                            message?: string;
                            /** @example 0xabc123... */
                            requestId?: string;
                        };
                    };
                };
                /** @description Bad Request - Invalid input or simulation failure */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example DELEGATION_REDEEM_FAILED */
                            error?: string;
                            /** @example INVALID_REQUEST_PARAMS */
                            errorCode?: string;
                            /** @example Delegation redemption reverted without data. Verify the signed delegation is unredeemed and matches the current chain, mode, and account. */
                            message?: string;
                            /** @example 0xabc123... */
                            requestId?: string;
                            details?: {
                                topLevel: {
                                    type: string;
                                    address?: string;
                                    contract?: string;
                                    function?: string;
                                    selector?: string;
                                    error?: string;
                                    revertReason?: string;
                                    gasUsed?: string;
                                };
                                innermost: {
                                    type: string;
                                    address?: string;
                                    contract?: string;
                                    function?: string;
                                    selector?: string;
                                    error?: string;
                                    revertReason?: string;
                                    gasUsed?: string;
                                };
                                path: {
                                    type: string;
                                    address?: string;
                                    contract?: string;
                                    function?: string;
                                    selector?: string;
                                    error?: string;
                                    revertReason?: string;
                                    gasUsed?: string;
                                }[];
                                revert: {
                                    /** @enum {string} */
                                    type: "errorString" | "panic" | "customError" | "unknownCustomError" | "empty";
                                    /** @example DELEGATION_REDEEM_FAILED */
                                    label: string;
                                    /** @example Delegation redemption reverted without data. Verify the signed delegation is unredeemed and matches the current chain, mode, and account. */
                                    message: string;
                                    /** @example 0x08c379a0 */
                                    selector?: string;
                                    /** @example Error */
                                    name?: string;
                                    args?: {
                                        [key: string]: string;
                                    };
                                    rawArgsHex?: string;
                                };
                            };
                        };
                    };
                };
                /** @description Unauthorized - Missing or invalid API key */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example Unauthorized */
                            error?: string;
                            /** @example UNAUTHORIZED */
                            errorCode?: string;
                        };
                    };
                };
                /** @description Internal Server Error */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example Internal server error */
                            error?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/fast-fill": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header: {
                    /** @description Required API key for authentication. Contact the team for getting an API Key */
                    "x-api-key": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /** @description The request ID of the request that needs to be fast filled */
                        requestId: string;
                        /** @description Optional solver input amount observed on origin, in raw base units. For an EXACT_INPUT or EXPECTED_OUTPUT quote with an origin swap it must be between the quote's minimum amount and the quoted amount; otherwise it must equal the quoted amount. Omit to use the quoted amount. */
                        solverInputCurrencyAmount?: string;
                        /** @description Optional per-request USD limit. If the computed fill value exceeds this amount, the request is rejected. Must be lower than or equal to the app's available USDC balance. */
                        maxFillAmountUsd?: number;
                    };
                };
            };
            responses: {
                /** @description Request was successful. It was either queued or found to be already executed. */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example Request successfully queued for fast fill. */
                            message?: string;
                        };
                    };
                };
                /** @description Bad Request - The request body contains invalid data. */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example Currency is required and could not be determined. */
                            message?: string;
                        };
                    };
                };
                /** @description Unauthorized - Missing or invalid API key. */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example Unauthorized: Check API Key */
                            message?: string;
                        };
                    };
                };
                /** @description Forbidden - Caller does not own the quote, has no sponsoring wallet with app balance configured, or fast fill is disabled for the app. */
                403: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example Forbidden: Fast fill requires a sponsoring wallet with app balance. */
                            message?: string;
                            /** @example FORBIDDEN */
                            errorCode?: string;
                        };
                    };
                };
                /** @description The requested requestId could not be found. */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example Request not found */
                            message?: string;
                        };
                    };
                };
                /** @description Conflict - This request is already being processed. */
                409: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example Conflict: This request is already being processed. */
                            message?: string;
                        };
                    };
                };
                /** @description Internal Server Error. */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @example An internal server error occurred. */
                            message?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/lives": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    withReport?: string | null;
                    skipPostgres?: string | null;
                    skipRedis?: string | null;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            status?: string;
                            report?: {
                                version?: string;
                            } & {
                                [key: string]: {
                                    status?: string;
                                    reason?: string | null;
                                };
                            };
                        };
                    };
                };
                /** @description Default Response */
                503: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            status?: string;
                            report?: {
                                version?: string;
                            } & {
                                [key: string]: {
                                    status?: string;
                                    reason?: string | null;
                                };
                            };
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/intents/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @deprecated */
        get: {
            parameters: {
                query?: {
                    /** @description A unique id representing the execution in the Relay system. You can obtain this id from the requests api or the check object within the step items. */
                    requestId?: string;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /**
                             * @description Note that fallback is returned in the case of a refund
                             * @enum {string}
                             */
                            status?: "failure" | "fallback" | "pending" | "received" | "success";
                            details?: string;
                            /** @description Incoming transaction hashes */
                            inTxHashes?: string[];
                            /** @description Outgoing transaction hashes */
                            txHashes?: string[];
                            /** @description The last timestamp the data was updated */
                            time?: number;
                            originChainId?: number;
                            destinationChainId?: number;
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/intents/status/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @deprecated */
        get: {
            parameters: {
                query?: {
                    /** @description A unique id representing the execution in the Relay system. You can obtain this id from the requests api or the check object within the step items. */
                    requestId?: string;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @enum {string} */
                            status?: "refund" | "waiting" | "depositing" | "failure" | "pending" | "success";
                            details?: string;
                            /** @description Incoming transaction hashes */
                            inTxHashes?: string[];
                            /** @description Outgoing transaction hashes */
                            txHashes?: string[];
                            /** @description The last timestamp the data was updated */
                            time?: number;
                            originChainId?: number;
                            destinationChainId?: number;
                            /** @description The timestamp when the quote request was created */
                            quoteCreatedAt?: number;
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/intents/status/v3": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    /** @description A unique id representing the execution in the Relay system. You can obtain this id from the requests api or the check object within the step items. */
                    requestId?: string;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @enum {string} */
                            status?: "refund" | "waiting" | "depositing" | "failure" | "pending" | "submitted" | "success";
                            details?: string;
                            /** @description Incoming transaction hashes */
                            inTxHashes?: string[];
                            /** @description Outgoing transaction hashes */
                            txHashes?: string[];
                            /** @description The last timestamp the data was updated */
                            updatedAt?: number;
                            originChainId?: number;
                            destinationChainId?: number;
                            /** @description The timestamp when the quote request was created */
                            quoteCreatedAt?: number;
                            /** @enum {string|null} */
                            failReason?: "UNKNOWN" | "SLIPPAGE" | "AMOUNT_TOO_LOW_TO_REFUND" | "DEPOSIT_ADDRESS_MISMATCH" | "DEPOSIT_CHAIN_MISMATCH" | "INCORRECT_DEPOSIT_CURRENCY" | "DOUBLE_SPEND" | "SOLVER_CAPACITY_EXCEEDED" | "SOLVER_BALANCE_TOO_LOW" | "DEPOSITED_AMOUNT_TOO_LOW_TO_FILL" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "NO_QUOTES" | "MISSING_REVERT_DATA" | "REVERSE_SWAP_FAILED" | "GENERATE_SWAP_FAILED" | "TOO_LITTLE_RECEIVED" | "EXECUTION_REVERTED" | "NEW_CALLDATA_INCLUDES_HIGHER_RENT_FEE" | "TRANSACTION_REVERTED" | "TRANSACTION_TOO_LARGE" | "ORIGIN_CURRENCY_MISMATCH" | "NO_INTERNAL_SWAP_ROUTES_FOUND" | "SWAP_USES_TOO_MUCH_GAS" | "INSUFFICIENT_FUNDS_FOR_RENT" | "SPONSOR_BALANCE_TOO_LOW" | "ORDER_EXPIRED" | "ORDER_IS_CANCELLED" | "TRANSFER_FROM_FAILED" | "TRANSFER_FAILED" | "SIGNATURE_EXPIRED" | "INVALID_SIGNATURE" | "INSUFFICIENT_NATIVE_TOKENS_SUPPLIED" | "TRANSFER_AMOUNT_EXCEEDS_ALLOWANCE" | "TRANSFER_AMOUNT_EXCEEDS_BALANCE" | "INVALID_SENDER" | "ACCOUNT_ABSTRACTION_INVALID_NONCE" | "ACCOUNT_ABSTRACTION_SIGNATURE_ERROR" | "SEAPORT_INEXACT_FRACTION" | "TOKEN_NOT_TRANSFERABLE" | "ZERO_SELL_AMOUNT" | "MINT_NOT_ACTIVE" | "ERC_1155_TOO_MANY_REQUESTED" | "INCORRECT_PAYMENT" | "INVALID_GAS_PRICE" | "FLUID_DEX_ERROR" | "ORDER_ALREADY_FILLED" | "SEAPORT_INVALID_FULFILLER" | "INVALID_SIGNER" | "MINT_QUANTITY_EXCEEDS_MAX_PER_WALLET" | "MINT_QUANTITY_EXCEEDS_MAX_SUPPLY" | "JUPITER_INVALID_TOKEN_ACCOUNT" | "INVALID_NONCE" | "ACCOUNT_ABSTRACTION_GAS_LIMIT" | "CONTRACT_PAUSED" | "SWAP_IMPACT_TOO_HIGH" | "INSUFFICIENT_POOL_LIQUIDITY" | "POOL_CAP_EXCEEDED" | "TTL_EXPIRED" | "DEPOSIT_CONFIRMATION_TIMEOUT" | "ORPHANED_DEPOSIT_REFUND" | "GASLESS_PERMIT_BALANCE_TOO_LOW" | "MANUAL_ADMIN_REFUND" | "QUOTED_GAS_LIMIT_EXCEEDED" | "DESTINATION_TOKEN_TRANSFER_REJECTED" | "DEPOSIT_REORGED" | "BLOCKED_WALLET" | "PROTOCOL_DEADLINE_EXPIRED" | "TRANSACTION_NOT_INCLUDED" | "TRANSACTION_SUBMISSION_FAILED" | "N/A" | null;
                            /** @enum {string|null} */
                            refundFailReason?: "AMOUNT_TOO_LOW_TO_REFUND" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "SWAP_CURRENCY_NOT_ON_ORIGIN" | "REFUND_RECIPIENT_IS_VASP" | "REFUND_RECIPIENT_IS_BLOCKED" | "MANUAL_REFUND_REQUIRED" | null;
                            /**
                             * @description Raw contract output for debugging only; do not show it to end users. The decoded revert reason when a failed or refunded request reverted on chain or in simulation: the Error(string) message, Panic(0x..) code, known custom error name, or 4-byte selector of an unknown custom error. Sanitized for safety because contracts can embed phishing links: limited to printable ASCII, URLs with a scheme, www prefix, IP address, port or path are removed, and dots in bare domains and dotted names are replaced with underscores so they can't be rendered as links (e.g. claim.store becomes claim_store and SafeMath.sub becomes SafeMath_sub). Truncated to 128 characters. Null when no revert data was captured or the request has not failed.
                             * @example TRANSFER_FROM_FAILED
                             */
                            revertReason?: string | null;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["listOrders"];
        put?: never;
        post: operations["createOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/{orderId}/signature": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["signOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/{orderId}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["cancelOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/requests/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @deprecated */
        get: {
            parameters: {
                query?: {
                    /** @description Maximum number of requests to return per page. */
                    limit?: number;
                    /** @description Pagination cursor returned by a previous response. Pass it back to fetch the next page. */
                    continuation?: string;
                    /** @description Filter requests where this address is the sender or recipient. */
                    user?: string;
                    /** @description Filter requests by an origin or destination transaction hash. */
                    hash?: string;
                    /** @description Filter requests where this is the origin chain. */
                    originChainId?: number;
                    /** @description Filter requests where this is the destination chain. Non-terminal requests are only returned to the API key that created them, or to a dev-portal key of the same integrator. */
                    destinationChainId?: number;
                    /** @description Comma-separated list of private chain UUIDs to include in the results. */
                    privateChainsToInclude?: string;
                    /** @description Filter by `requestId` — the Relay-level intent identifier returned by the quote api. Used for status polling, webhooks, and most other API endpoints. */
                    id?: string;
                    /** @description Filter by `orderId` — the protocol-level deposit identifier passed as `bytes32 id` to the Relay Depository when funds are deposited, and emitted in the deposit event. */
                    orderId?: string;
                    /** @description When true, include `orderData`; public non-terminal requests omit it entirely. */
                    includeOrderData?: boolean;
                    /** @description Filter requests created at or after this Unix timestamp (seconds). */
                    startTimestamp?: number;
                    /** @description Filter requests created at or before this Unix timestamp (seconds). */
                    endTimestamp?: number;
                    /** @description Filter requests by origin-chain block number (inclusive lower bound). */
                    startBlock?: number;
                    /** @description Filter requests by origin-chain block number (inclusive upper bound). */
                    endBlock?: number;
                    /** @description Get all requests for a single chain in either direction. Setting originChainId and/or destinationChainId will override this parameter. Non-terminal requests are only returned to the API key that created them, or to a dev-portal key of the same integrator. */
                    chainId?: string;
                    /** @description Filter requests by the `referrer` value supplied at quote time. */
                    referrer?: string;
                    /** @description Filter requests by deposit address. Returns all requests associated with this deposit address. */
                    depositAddress?: string;
                    /** @description When filtering by id or depositAddress, also return child transactions (e.g. duplicates, retries, refunds) linked to the original request. */
                    includeChildRequests?: boolean;
                    /** @description When true, include fields available only to the authenticating integrator for their own requests. */
                    includeAuthenticatedData?: boolean;
                    /** @description Filter requests by status. */
                    status?: "success" | "failure" | "refund" | "pending" | "depositing";
                    /** @description Filter requests by the API key that created them. */
                    apiKey?: string;
                    /** @description Field to sort by. */
                    sortBy?: "createdAt" | "updatedAt";
                    /** @description Sort direction. */
                    sortDirection?: "asc" | "desc";
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /**
                             * @example {
                             *       "id": "0xddd6c1a0340e940b7be4f5a4be076df8b7ec7de7b18f9ec6efe4bfffd2f21cf6",
                             *       "status": "success",
                             *       "user": "0x456bccd1eaa77d5cc5ace1723b5dcca00d67cdea",
                             *       "recipient": "0x456bccd1eaa77d5cc5ace1723b5dcca00d67cdea",
                             *       "depositAddress": {
                             *         "address": "0x456bccd1eaa77d5cc5ace1723b5dcca00d67cdea",
                             *         "depositAddressType": "open",
                             *         "depositor": "0x456bccd1eaa77d5cc5ace1723b5dcca00d67cdea",
                             *         "depositTxHash": "0x34d78ccb41099f0546be1c35541b28ab4c92b498aeb4cae6e849c51c05fe1f1b"
                             *       },
                             *       "data": {
                             *         "subsidizedRequest": false,
                             *         "fees": {
                             *           "gas": "2622672522398",
                             *           "fixed": "10000000000000",
                             *           "price": "39000000000000"
                             *         },
                             *         "feesUsd": {
                             *           "gas": "9057",
                             *           "fixed": "34534",
                             *           "price": "134684"
                             *         },
                             *         "inTxs": [
                             *           {
                             *             "fee": "423218878900",
                             *             "data": {
                             *               "to": "0xf70da97812cb96acdf810712aa562db8dfa3dbef",
                             *               "data": "0x5869d8",
                             *               "from": "0x456bccd1eaa77d5cc5ace1723b5dcca00d67cdea",
                             *               "value": "2651622672522398"
                             *             },
                             *             "hash": "0xe53021eaa63d100b08338197d26953e2219bcbad828267dd936c549ff643aad7",
                             *             "type": "onchain",
                             *             "chainId": 7777777,
                             *             "timestamp": 1713290377
                             *           }
                             *         ],
                             *         "currency": "eth",
                             *         "price": "2600000000000000",
                             *         "usesExternalLiquidity": false,
                             *         "outTxs": [
                             *           {
                             *             "fee": "1837343366480",
                             *             "data": {
                             *               "to": "0x456bccd1eaa77d5cc5ace1723b5dcca00d67cdea",
                             *               "data": "0x5869d8",
                             *               "from": "0xf70da97812cb96acdf810712aa562db8dfa3dbef",
                             *               "value": "2600000000000000"
                             *             },
                             *             "hash": "0x9da7bc54dfe6229d6980fd62250d472f23dfe0f41a1cdc870c81a08b3445f254",
                             *             "type": "onchain",
                             *             "chainId": 8453,
                             *             "timestamp": 1713290383
                             *           }
                             *         ]
                             *       },
                             *       "moonpayId": "9dc342c3-538b-4731-aba7-13ed89acc7ae",
                             *       "createdAt": "2024-04-16T17:59:39.702Z",
                             *       "updatedAt": "2024-04-16T17:59:46.145Z"
                             *     }
                             */
                            requests?: {
                                /** @description The `requestId` — the Relay-level intent identifier used across the API for status polling, webhooks, and most other endpoints. Distinct from `protocol.orderId`, which is the protocol-level deposit identifier extractable from on-chain data. */
                                id?: string;
                                /**
                                 * @description Note that fallback is returned in the case of a refund
                                 * @enum {string}
                                 */
                                status?: "refund" | "waiting" | "depositing" | "failure" | "pending" | "success";
                                /** @description The address that initiated the request. */
                                user?: string;
                                /** @description The address that receives the destination output. */
                                recipient?: string;
                                depositAddress?: {
                                    address?: string;
                                    /** @enum {string} */
                                    depositAddressType?: "strict" | "open";
                                    depositor?: string | null;
                                    depositTxHash?: string | null;
                                } | null;
                                data?: {
                                    /** @description Slippage tolerance for the swap. This value is in basis points (1/100th of a percent), e.g. 50 for 0.5% slippage */
                                    slippageTolerance?: string;
                                    /** @enum {string} */
                                    failReason?: "UNKNOWN" | "SLIPPAGE" | "AMOUNT_TOO_LOW_TO_REFUND" | "DEPOSIT_ADDRESS_MISMATCH" | "DEPOSIT_CHAIN_MISMATCH" | "INCORRECT_DEPOSIT_CURRENCY" | "DOUBLE_SPEND" | "SOLVER_CAPACITY_EXCEEDED" | "SOLVER_BALANCE_TOO_LOW" | "DEPOSITED_AMOUNT_TOO_LOW_TO_FILL" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "NO_QUOTES" | "MISSING_REVERT_DATA" | "REVERSE_SWAP_FAILED" | "GENERATE_SWAP_FAILED" | "TOO_LITTLE_RECEIVED" | "EXECUTION_REVERTED" | "NEW_CALLDATA_INCLUDES_HIGHER_RENT_FEE" | "TRANSACTION_REVERTED" | "TRANSACTION_TOO_LARGE" | "ORIGIN_CURRENCY_MISMATCH" | "NO_INTERNAL_SWAP_ROUTES_FOUND" | "SWAP_USES_TOO_MUCH_GAS" | "INSUFFICIENT_FUNDS_FOR_RENT" | "SPONSOR_BALANCE_TOO_LOW" | "ORDER_EXPIRED" | "ORDER_IS_CANCELLED" | "TRANSFER_FROM_FAILED" | "TRANSFER_FAILED" | "SIGNATURE_EXPIRED" | "INVALID_SIGNATURE" | "INSUFFICIENT_NATIVE_TOKENS_SUPPLIED" | "TRANSFER_AMOUNT_EXCEEDS_ALLOWANCE" | "TRANSFER_AMOUNT_EXCEEDS_BALANCE" | "INVALID_SENDER" | "ACCOUNT_ABSTRACTION_INVALID_NONCE" | "ACCOUNT_ABSTRACTION_SIGNATURE_ERROR" | "SEAPORT_INEXACT_FRACTION" | "TOKEN_NOT_TRANSFERABLE" | "ZERO_SELL_AMOUNT" | "MINT_NOT_ACTIVE" | "ERC_1155_TOO_MANY_REQUESTED" | "INCORRECT_PAYMENT" | "INVALID_GAS_PRICE" | "FLUID_DEX_ERROR" | "ORDER_ALREADY_FILLED" | "SEAPORT_INVALID_FULFILLER" | "INVALID_SIGNER" | "MINT_QUANTITY_EXCEEDS_MAX_PER_WALLET" | "MINT_QUANTITY_EXCEEDS_MAX_SUPPLY" | "JUPITER_INVALID_TOKEN_ACCOUNT" | "INVALID_NONCE" | "ACCOUNT_ABSTRACTION_GAS_LIMIT" | "CONTRACT_PAUSED" | "SWAP_IMPACT_TOO_HIGH" | "INSUFFICIENT_POOL_LIQUIDITY" | "POOL_CAP_EXCEEDED" | "TTL_EXPIRED" | "DEPOSIT_CONFIRMATION_TIMEOUT" | "ORPHANED_DEPOSIT_REFUND" | "GASLESS_PERMIT_BALANCE_TOO_LOW" | "MANUAL_ADMIN_REFUND" | "QUOTED_GAS_LIMIT_EXCEEDED" | "DESTINATION_TOKEN_TRANSFER_REJECTED" | "DEPOSIT_REORGED" | "BLOCKED_WALLET" | "PROTOCOL_DEADLINE_EXPIRED" | "TRANSACTION_NOT_INCLUDED" | "TRANSACTION_SUBMISSION_FAILED" | "N/A";
                                    /** @enum {string} */
                                    refundFailReason?: "AMOUNT_TOO_LOW_TO_REFUND" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "SWAP_CURRENCY_NOT_ON_ORIGIN" | "REFUND_RECIPIENT_IS_VASP" | "REFUND_RECIPIENT_IS_BLOCKED" | "MANUAL_REFUND_REQUIRED";
                                    /**
                                     * @description Raw contract output for debugging only; do not show it to end users. The decoded revert reason when a failed or refunded request reverted on chain or in simulation: the Error(string) message, Panic(0x..) code, known custom error name, or 4-byte selector of an unknown custom error. Sanitized for safety because contracts can embed phishing links: limited to printable ASCII, URLs with a scheme, www prefix, IP address, port or path are removed, and dots in bare domains and dotted names are replaced with underscores so they can't be rendered as links (e.g. claim.store becomes claim_store and SafeMath.sub becomes SafeMath_sub). Truncated to 128 characters. Null when no revert data was captured or the request has not failed.
                                     * @example TRANSFER_FROM_FAILED
                                     */
                                    revertReason?: string | null;
                                    /** @description Regenerated requestId that now owns the sweep/fill for a superseded deposit-address request. */
                                    supersededByRequestId?: string | null;
                                    failedTxHash?: string;
                                    failedTxBlockNumber?: number;
                                    failedCallData?: {
                                        from?: string;
                                        to?: string;
                                        data?: string;
                                        value?: string;
                                    };
                                    subsidizedRequest?: boolean;
                                    fees?: {
                                        /** @description Estimated gas cost required for execution, in wei */
                                        gas?: string;
                                        /** @description The fixed fee which is always added to execution, in wei */
                                        fixed?: string;
                                        /** @description The dynamic fee which is a result of the chain and the amount, in wei */
                                        price?: string;
                                        /** @description The fee taken by the API gateway, in wei */
                                        gateway?: string;
                                    };
                                    feesUsd?: {
                                        gas?: string;
                                        fixed?: string;
                                        price?: string;
                                        gateway?: string;
                                    };
                                    inTxs?: {
                                        /** @description Total fees in wei */
                                        fee?: string;
                                        data?: unknown;
                                        stateChanges?: unknown;
                                        hash?: string;
                                        block?: number;
                                        /** @description The type of transaction, always set to onchain */
                                        type?: string;
                                        chainId?: number;
                                        timestamp?: number;
                                        /** @enum {string} */
                                        status?: "success" | "failure";
                                    }[];
                                    currency?: string;
                                    currencyObject?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    feeCurrency?: string;
                                    feeCurrencyObject?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    appFeeCurrencyObject?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    /**
                                     * @example {
                                     *       "currency": {
                                     *         "chainId": 8453,
                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                     *         "symbol": "USDC",
                                     *         "name": "USD Coin",
                                     *         "decimals": 6,
                                     *         "metadata": {
                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                     *           "verified": false,
                                     *           "isNative": false
                                     *         }
                                     *       },
                                     *       "amount": "30754920",
                                     *       "amountFormatted": "30.75492",
                                     *       "amountUsd": "30.901612",
                                     *       "minimumAmount": "30454920"
                                     *     }
                                     */
                                    refundCurrencyData?: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    };
                                    appFees?: {
                                        recipient?: string | null;
                                        bps?: string | null;
                                        amount?: string | null;
                                        amountUsd?: string | null;
                                        amountUsdCurrent?: string | null;
                                    }[];
                                    subsidizedFee?: {
                                        origin?: {
                                            amount?: string;
                                            address?: string;
                                            chainId?: number;
                                        };
                                        sponsor?: {
                                            amount?: string;
                                            address?: string;
                                            chainId?: number;
                                        };
                                        amountUsd?: string;
                                        amountUsdCurrent?: string;
                                    };
                                    /** @description Granular fee sponsorship details derived from the solver's internal sponsorship resolution. */
                                    feeSponsorship?: {
                                        /** @description The quote-time sponsorship expectation for the request. */
                                        quoted?: {
                                            /** @description The normalized sponsorship buckets selected for this request. */
                                            selectedComponents: ("execution" | "swap" | "relay" | "app" | "rent")[];
                                            /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                            maxSubsidizationAmount?: string;
                                            /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                            subsidizationBps?: number;
                                            /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                            capHit: boolean;
                                            /** @description Per-bucket sponsorship details for the sponsorable fee components. */
                                            components: {
                                                /** @description Execution fee sponsorship details. */
                                                execution: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                                /** @description Swap fee sponsorship details. */
                                                swap: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                                /** @description Relay protocol fee sponsorship details. */
                                                relay: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                                /** @description App fee sponsorship details. */
                                                app: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                                /** @description Solana ATA rent sponsorship details. */
                                                rent: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                            };
                                            /**
                                             * @description The total amount sponsored for this phase.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsoredTotal: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The total amount the user paid across the sponsorable fee buckets for this phase.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPaysTotal: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                        };
                                        /** @description The post-solve sponsorship outcome recorded for the request. */
                                        actual?: {
                                            /** @description The normalized sponsorship buckets selected for this request. */
                                            selectedComponents: ("execution" | "swap" | "relay" | "app" | "rent")[];
                                            /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                            maxSubsidizationAmount?: string;
                                            /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                            subsidizationBps?: number;
                                            /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                            capHit: boolean;
                                            /** @description Per-bucket sponsorship details for the sponsorable fee components. */
                                            components: {
                                                /** @description Execution fee sponsorship details. */
                                                execution: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                                /** @description Swap fee sponsorship details. */
                                                swap: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                                /** @description Relay protocol fee sponsorship details. */
                                                relay: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                                /** @description App fee sponsorship details. */
                                                app: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                                /** @description Solana ATA rent sponsorship details. */
                                                rent: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /**
                                                     * @description The full amount charged for this fee bucket.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    total: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket covered by the sponsor.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    sponsored: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                    /**
                                                     * @description The portion of this fee bucket that remained user-paid.
                                                     * @example {
                                                     *       "currency": {
                                                     *         "chainId": 8453,
                                                     *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                     *         "symbol": "USDC",
                                                     *         "name": "USD Coin",
                                                     *         "decimals": 6,
                                                     *         "metadata": {
                                                     *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                     *           "verified": false,
                                                     *           "isNative": false
                                                     *         }
                                                     *       },
                                                     *       "amount": "30754920",
                                                     *       "amountFormatted": "30.75492",
                                                     *       "amountUsd": "30.901612",
                                                     *       "minimumAmount": "30454920"
                                                     *     }
                                                     */
                                                    userPays: {
                                                        currency?: {
                                                            chainId?: number;
                                                            address?: string;
                                                            symbol?: string;
                                                            name?: string;
                                                            decimals?: number;
                                                            metadata?: {
                                                                logoURI?: string;
                                                                verified?: boolean;
                                                                isNative?: boolean;
                                                            };
                                                        };
                                                        amount?: string;
                                                        amountFormatted?: string;
                                                        amountUsd?: string;
                                                        minimumAmount?: string;
                                                    };
                                                };
                                            };
                                            /**
                                             * @description The total amount sponsored for this phase.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            sponsoredTotal: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /**
                                             * @description The total amount the user paid across the sponsorable fee buckets for this phase.
                                             * @example {
                                             *       "currency": {
                                             *         "chainId": 8453,
                                             *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                             *         "symbol": "USDC",
                                             *         "name": "USD Coin",
                                             *         "decimals": 6,
                                             *         "metadata": {
                                             *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                             *           "verified": false,
                                             *           "isNative": false
                                             *         }
                                             *       },
                                             *       "amount": "30754920",
                                             *       "amountFormatted": "30.75492",
                                             *       "amountUsd": "30.901612",
                                             *       "minimumAmount": "30454920"
                                             *     }
                                             */
                                            userPaysTotal: {
                                                currency?: {
                                                    chainId?: number;
                                                    address?: string;
                                                    symbol?: string;
                                                    name?: string;
                                                    decimals?: number;
                                                    metadata?: {
                                                        logoURI?: string;
                                                        verified?: boolean;
                                                        isNative?: boolean;
                                                    };
                                                };
                                                amount?: string;
                                                amountFormatted?: string;
                                                amountUsd?: string;
                                                minimumAmount?: string;
                                            };
                                            /** @description How much the sponsor ultimately paid, denominated in the sponsor payment currency. */
                                            sponsorPayment?: {
                                                /** @description The sponsor payment amount. */
                                                amount: string;
                                                /** @description The sponsor payment currency address. */
                                                address: string;
                                                /** @description The sponsor payment chain id. */
                                                chainId: number;
                                            };
                                        };
                                    };
                                    /** @description Breakdown of price impact by component, with quoted and actual values */
                                    expandedPriceImpact?: {
                                        /** @description Price impact as estimated at quote time */
                                        quoted?: {
                                            /** @description Cost to execute swap or bridge depending on available liquidity. This value can be negative (representing network rewards for improving liquidity distribution) */
                                            swap?: {
                                                usd?: string;
                                            };
                                            /** @description Fees paid to cover transaction execution costs */
                                            execution?: {
                                                usd?: string;
                                            };
                                            /** @description Fees paid to the protocol */
                                            relay?: {
                                                usd?: string;
                                            };
                                            /** @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app */
                                            app?: {
                                                usd?: string;
                                            };
                                            /** @description Fees paid by a sponsor for this request */
                                            sponsored?: {
                                                usd?: string;
                                            };
                                        };
                                        /** @description Price impact as computed at fill time */
                                        actual?: {
                                            /** @description Cost to execute swap or bridge depending on available liquidity. This value can be negative (representing network rewards for improving liquidity distribution) */
                                            swap?: {
                                                usd?: string;
                                            };
                                            /** @description Fees paid to cover transaction execution costs */
                                            execution?: {
                                                usd?: string;
                                            };
                                            /** @description Fees paid to the protocol */
                                            relay?: {
                                                usd?: string;
                                            };
                                            /** @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app */
                                            app?: {
                                                usd?: string;
                                            };
                                            /** @description Fees paid by a sponsor for this request */
                                            sponsored?: {
                                                usd?: string;
                                            };
                                        };
                                    } | null;
                                    paidAppFees?: {
                                        recipient?: string | null;
                                        bps?: string | null;
                                        amount?: string | null;
                                        amountUsd?: string | null;
                                        amountUsdCurrent?: string | null;
                                    }[];
                                    platformFee?: {
                                        bucket?: string;
                                        ruleId?: string;
                                        relayFeeBps?: number;
                                        integratorFeeBps?: number;
                                        totalFeeBps?: number;
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        relayFee?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        integratorFee?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        totalPlatformFee?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        integratorFeeRecipient?: string | null;
                                    } | null;
                                    metadata?: {
                                        sender?: string;
                                        recipient?: string;
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "amountUsdCurrent": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        currencyIn?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            amountUsdCurrent?: string;
                                            minimumAmount?: string;
                                        };
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "amountUsdCurrent": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        currencyOut?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            amountUsdCurrent?: string;
                                            minimumAmount?: string;
                                        };
                                        /**
                                         * @example {
                                         *       "currency": {
                                         *         "chainId": 8453,
                                         *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                         *         "symbol": "USDC",
                                         *         "name": "USD Coin",
                                         *         "decimals": 6,
                                         *         "metadata": {
                                         *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                         *           "verified": false,
                                         *           "isNative": false
                                         *         }
                                         *       },
                                         *       "amount": "30754920",
                                         *       "amountFormatted": "30.75492",
                                         *       "amountUsd": "30.901612",
                                         *       "minimumAmount": "30454920"
                                         *     }
                                         */
                                        currencyGasTopup?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        rate?: string;
                                        quoteOraclePrice?: {
                                            rate?: string;
                                            inputAmount?: string;
                                            outputAmount?: string;
                                            observedAt?: string;
                                            from?: {
                                                chainId?: number;
                                                address?: string;
                                                currencyId?: string;
                                                decimals?: number;
                                            };
                                            to?: {
                                                chainId?: number;
                                                address?: string;
                                                currencyId?: string;
                                                decimals?: number;
                                            };
                                        };
                                        route?: {
                                            /** @description The route taken for the origin chain swap */
                                            origin?: {
                                                /**
                                                 * @example {
                                                 *       "currency": {
                                                 *         "chainId": 8453,
                                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                 *         "symbol": "USDC",
                                                 *         "name": "USD Coin",
                                                 *         "decimals": 6,
                                                 *         "metadata": {
                                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                 *           "verified": false,
                                                 *           "isNative": false
                                                 *         }
                                                 *       },
                                                 *       "amount": "30754920",
                                                 *       "amountFormatted": "30.75492",
                                                 *       "amountUsd": "30.901612",
                                                 *       "minimumAmount": "30454920"
                                                 *     }
                                                 */
                                                inputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                };
                                                /**
                                                 * @example {
                                                 *       "currency": {
                                                 *         "chainId": 8453,
                                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                 *         "symbol": "USDC",
                                                 *         "name": "USD Coin",
                                                 *         "decimals": 6,
                                                 *         "metadata": {
                                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                 *           "verified": false,
                                                 *           "isNative": false
                                                 *         }
                                                 *       },
                                                 *       "amount": "30754920",
                                                 *       "amountFormatted": "30.75492",
                                                 *       "amountUsd": "30.901612",
                                                 *       "minimumAmount": "30454920"
                                                 *     }
                                                 */
                                                outputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                };
                                                router?: string;
                                                includedSwapSources?: string[];
                                            };
                                            /** @description The route taken for the origin chain swap */
                                            destination?: {
                                                /**
                                                 * @example {
                                                 *       "currency": {
                                                 *         "chainId": 8453,
                                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                 *         "symbol": "USDC",
                                                 *         "name": "USD Coin",
                                                 *         "decimals": 6,
                                                 *         "metadata": {
                                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                 *           "verified": false,
                                                 *           "isNative": false
                                                 *         }
                                                 *       },
                                                 *       "amount": "30754920",
                                                 *       "amountFormatted": "30.75492",
                                                 *       "amountUsd": "30.901612",
                                                 *       "minimumAmount": "30454920"
                                                 *     }
                                                 */
                                                inputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                };
                                                /**
                                                 * @example {
                                                 *       "currency": {
                                                 *         "chainId": 8453,
                                                 *         "address": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
                                                 *         "symbol": "USDC",
                                                 *         "name": "USD Coin",
                                                 *         "decimals": 6,
                                                 *         "metadata": {
                                                 *           "logoURI": "https://ethereum-optimism.github.io/data/USDC/logo.png",
                                                 *           "verified": false,
                                                 *           "isNative": false
                                                 *         }
                                                 *       },
                                                 *       "amount": "30754920",
                                                 *       "amountFormatted": "30.75492",
                                                 *       "amountUsd": "30.901612",
                                                 *       "minimumAmount": "30454920"
                                                 *     }
                                                 */
                                                outputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                };
                                                router?: string;
                                                includedSwapSources?: string[];
                                            };
                                        };
                                    };
                                    price?: string;
                                    usesExternalLiquidity?: boolean;
                                    timeEstimate?: number;
                                    triggeredByFastFill?: boolean;
                                    outTxs?: {
                                        /** @description Total fees in wei */
                                        fee?: string;
                                        data?: unknown;
                                        stateChanges?: unknown;
                                        hash?: string;
                                        block?: number;
                                        /** @description The type of transaction, always set to onchain */
                                        type?: string;
                                        chainId?: number;
                                        timestamp?: number;
                                        /** @enum {string} */
                                        status?: "success" | "failure";
                                    }[];
                                };
                                protocol?: {
                                    /** @description The protocol-level deposit identifier passed as `bytes32 id` to the Relay Depository when funds are deposited, and emitted in the deposit event. Use this to correlate on-chain deposit data to a Relay request. Distinct from the `requestId`, which is the Relay-level intent identifier used across the API. */
                                    orderId?: string;
                                    /** @enum {string} */
                                    hubType?: "onchain";
                                    /** @description True if the deposit is recoverable via the protocol withdrawal flow. */
                                    isWithdrawable?: boolean;
                                    solver?: {
                                        address?: string;
                                        protocolChainId?: string;
                                        chainId?: number;
                                    };
                                    deposit?: {
                                        origin?: {
                                            amount?: string;
                                            chainId?: number;
                                            currency?: string;
                                            depositor?: string;
                                            depository?: string;
                                            onchainId?: string;
                                            transactionId?: string;
                                        };
                                        relay?: {
                                            amount?: string;
                                            chainId?: number;
                                            currency?: string;
                                            hash?: string;
                                            /** @enum {string} */
                                            operation?: "mint";
                                            tokenMetadata?: {
                                                decimals?: number;
                                                name?: string;
                                                symbol?: string;
                                            };
                                        };
                                        attestation?: {
                                            execution?: {
                                                actions?: string[];
                                                idempotencyKey?: string;
                                            };
                                            attestations?: {
                                                oracleChainId?: string;
                                                oracleContract?: string;
                                                signerAddress?: string;
                                                signature?: string;
                                            }[];
                                        };
                                    };
                                    settlement?: {
                                        destination?: {
                                            fills?: {
                                                chainId?: number;
                                                transactionId?: string;
                                            }[];
                                            refunds?: {
                                                chainId?: number;
                                                transactionId?: string;
                                            }[];
                                        };
                                        relay?: {
                                            amount?: string;
                                            chainId?: number;
                                            currency?: string;
                                            hash?: string;
                                            /** @enum {string} */
                                            operation?: "transfer" | "burn" | "mixed";
                                            solver?: string;
                                            tokenMetadata?: {
                                                decimals?: number;
                                                name?: string;
                                                symbol?: string;
                                            };
                                        };
                                        attestation?: {
                                            execution?: {
                                                actions?: string[];
                                                idempotencyKey?: string;
                                            };
                                            attestations?: {
                                                oracleChainId?: string;
                                                oracleContract?: string;
                                                signerAddress?: string;
                                                signature?: string;
                                            }[];
                                        };
                                    };
                                };
                                orderData?: unknown;
                                referrer?: string;
                                moonpayId?: string;
                                createdAt?: string;
                                updatedAt?: string;
                            }[];
                            continuation?: string;
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/requests/v3": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    /** @description Maximum number of requests to return per page. */
                    limit?: number;
                    /** @description Pagination cursor returned by a previous response. Pass it back to fetch the next page. */
                    continuation?: string;
                    /** @description When true, also compute and return the total count of requests matching these filters (ignores limit/continuation). Adds latency — omit unless the total is needed. */
                    includeTotal?: boolean;
                    /** @description Filter requests by wallet address — matches requests where this address is the sender or the deposit-address depositor. */
                    user?: string;
                    /** @description Broad term search across request ID, wallet, deposit address, and all transaction hashes (deposit, fill, refund, failed, and chain entry transaction IDs). Use `id`, `depositTxHash`, `fillTxHash`, or `refundTxHash` for targeted single-field lookups. */
                    term?: string;
                    /** @description Filter by requestId — the Relay-level intent identifier returned by the quote API. */
                    id?: string;
                    /** @description Filter by protocol-level orderId. */
                    orderId?: string;
                    /** @description Filter by deposit transaction hash. */
                    depositTxHash?: string;
                    /** @description Filter by fill transaction hash. */
                    fillTxHash?: string;
                    /** @description Filter by refund transaction hash. */
                    refundTxHash?: string;
                    /** @description Filter requests where this is the origin chain. */
                    originChainId?: number;
                    /** @description Filter requests where this is the destination chain. Requests are limited to the caller’s integrator and requests without an API key. */
                    destinationChainId?: number;
                    /** @description Get all requests for a single chain in either direction. Overridden by originChainId / destinationChainId. Requests are limited to the caller’s integrator and requests without an API key. */
                    chainId?: number;
                    /** @description Comma-separated list of private chain UUIDs to include in results. */
                    privateChainsToInclude?: string;
                    /** @description Filter requests associated with this deposit address. */
                    depositAddress?: string;
                    /** @description Filter requests where this address is the recipient. */
                    recipient?: string;
                    /** @description Filter requests by status. */
                    status?: "success" | "failure" | "refund" | "pending" | "depositing";
                    /** @description Filter requests by failure reason. Only returns requests that failed with this specific reason. */
                    failReason?: "UNKNOWN" | "SLIPPAGE" | "AMOUNT_TOO_LOW_TO_REFUND" | "DEPOSIT_ADDRESS_MISMATCH" | "DEPOSIT_CHAIN_MISMATCH" | "INCORRECT_DEPOSIT_CURRENCY" | "DOUBLE_SPEND" | "SOLVER_CAPACITY_EXCEEDED" | "SOLVER_BALANCE_TOO_LOW" | "DEPOSITED_AMOUNT_TOO_LOW_TO_FILL" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "NO_QUOTES" | "MISSING_REVERT_DATA" | "REVERSE_SWAP_FAILED" | "GENERATE_SWAP_FAILED" | "TOO_LITTLE_RECEIVED" | "EXECUTION_REVERTED" | "NEW_CALLDATA_INCLUDES_HIGHER_RENT_FEE" | "TRANSACTION_REVERTED" | "TRANSACTION_TOO_LARGE" | "ORIGIN_CURRENCY_MISMATCH" | "NO_INTERNAL_SWAP_ROUTES_FOUND" | "SWAP_USES_TOO_MUCH_GAS" | "INSUFFICIENT_FUNDS_FOR_RENT" | "SPONSOR_BALANCE_TOO_LOW" | "ORDER_EXPIRED" | "ORDER_IS_CANCELLED" | "TRANSFER_FROM_FAILED" | "TRANSFER_FAILED" | "SIGNATURE_EXPIRED" | "INVALID_SIGNATURE" | "INSUFFICIENT_NATIVE_TOKENS_SUPPLIED" | "TRANSFER_AMOUNT_EXCEEDS_ALLOWANCE" | "TRANSFER_AMOUNT_EXCEEDS_BALANCE" | "INVALID_SENDER" | "ACCOUNT_ABSTRACTION_INVALID_NONCE" | "ACCOUNT_ABSTRACTION_SIGNATURE_ERROR" | "SEAPORT_INEXACT_FRACTION" | "TOKEN_NOT_TRANSFERABLE" | "ZERO_SELL_AMOUNT" | "MINT_NOT_ACTIVE" | "ERC_1155_TOO_MANY_REQUESTED" | "INCORRECT_PAYMENT" | "INVALID_GAS_PRICE" | "FLUID_DEX_ERROR" | "ORDER_ALREADY_FILLED" | "SEAPORT_INVALID_FULFILLER" | "INVALID_SIGNER" | "MINT_QUANTITY_EXCEEDS_MAX_PER_WALLET" | "MINT_QUANTITY_EXCEEDS_MAX_SUPPLY" | "JUPITER_INVALID_TOKEN_ACCOUNT" | "INVALID_NONCE" | "ACCOUNT_ABSTRACTION_GAS_LIMIT" | "CONTRACT_PAUSED" | "SWAP_IMPACT_TOO_HIGH" | "INSUFFICIENT_POOL_LIQUIDITY" | "POOL_CAP_EXCEEDED" | "TTL_EXPIRED" | "DEPOSIT_CONFIRMATION_TIMEOUT" | "ORPHANED_DEPOSIT_REFUND" | "GASLESS_PERMIT_BALANCE_TOO_LOW" | "MANUAL_ADMIN_REFUND" | "QUOTED_GAS_LIMIT_EXCEEDED" | "DESTINATION_TOKEN_TRANSFER_REJECTED" | "DEPOSIT_REORGED" | "BLOCKED_WALLET" | "PROTOCOL_DEADLINE_EXPIRED" | "TRANSACTION_NOT_INCLUDED" | "TRANSACTION_SUBMISSION_FAILED" | "N/A";
                    /** @description Filter requests by refund failure reason. */
                    refundFailReason?: "AMOUNT_TOO_LOW_TO_REFUND" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "SWAP_CURRENCY_NOT_ON_ORIGIN" | "REFUND_RECIPIENT_IS_VASP" | "REFUND_RECIPIENT_IS_BLOCKED" | "MANUAL_REFUND_REQUIRED";
                    /** @description Filter requests by API key. Accepts a single value or a comma-separated list (OR matching). Maximum 50 values across apiKey and apiKeyId. */
                    apiKey?: string;
                    /** @description Filter by App IDs (app_id_<uuid>, comma-separated, maximum 50) owned by your integrator. Matches indexed App attribution across current and revoked keys. */
                    appId?: string;
                    /** @description Filter by API key IDs (lowercase key_id_<uuid>, comma-separated), owned by your integrator. OR matching with apiKey; maximum 50 values combined. */
                    apiKeyId?: string;
                    /** @description Filter requests by requestType (case-insensitive). Supported values: Bridge, Crosschain Swap, Same-chain Swap, Send, Wrap, Unwrap, Call. */
                    requestType?: string;
                    /** @description Filter requests by the exact `referrer` value supplied at quote time. Without `apiKeyId` or `apiKey`, returns only matching public keyless requests. Every supplied key must belong to the authenticating integrator. Includes matching requests for the selected keys and public requests with neither a recorded API key nor a legacy fill API key, regardless of age. Existing visibility restrictions still apply; public requests are not assigned to your integrator. */
                    referrer?: string;
                    /** @description Filter by origin currency chain ID. */
                    currencyInChainId?: number;
                    /** @description Filter by destination currency chain ID. Requests are limited to the caller’s integrator and requests without an API key. */
                    currencyOutChainId?: number;
                    /** @description Filter by origin currency contract address. */
                    currencyInAddress?: string;
                    /** @description Filter by destination currency contract address. Requests are limited to the caller’s integrator and requests without an API key. */
                    currencyOutAddress?: string;
                    /** @description Filter by origin currency symbol (e.g. USDC). Case-insensitive; matches across all chains. */
                    currencyInSymbol?: string;
                    /** @description Filter by destination currency symbol (e.g. USDC). Case-insensitive; matches across all chains. Requests are limited to the caller’s integrator and requests without an API key. */
                    currencyOutSymbol?: string;
                    /** @description Field to sort by. */
                    sortBy?: "createdAt" | "updatedAt" | "amountUsd";
                    /** @description Sort direction (default: desc for time fields, asc for amountUsd). */
                    sortDirection?: "asc" | "desc";
                    /** @description Filter requests with createdAt ≥ this Unix timestamp (seconds). Applied to updatedAt instead when sortBy=updatedAt. */
                    startTimestamp?: number;
                    /** @description Filter requests with createdAt ≤ this Unix timestamp (seconds). Applied to updatedAt instead when sortBy=updatedAt. */
                    endTimestamp?: number;
                    /** @description Filter by chain entry block number (inclusive lower bound). When originChainId is also set, scoped to origin-chain entries only. */
                    startBlock?: number;
                    /** @description Filter by chain entry block number (inclusive upper bound). When originChainId is also set, scoped to origin-chain entries only. */
                    endBlock?: number;
                    /** @description Filter requests with currencyIn.amountUsd ≥ this value. */
                    amountUsdMin?: number;
                    /** @description Filter requests with currencyIn.amountUsd ≤ this value. */
                    amountUsdMax?: number;
                    /** @description Filter requests with total app fees USD ≥ this value. */
                    appFeesAmountUsdMin?: number;
                    /** @description Filter requests with total app fees USD ≤ this value. */
                    appFeesAmountUsdMax?: number;
                    /** @description Filter requests with fill time ≥ this value (seconds). */
                    fillTimeMin?: number;
                    /** @description Filter requests with fill time ≤ this value (seconds). */
                    fillTimeMax?: number;
                    /** @description Comma-separated feature flags to filter by. Requests must have at least one of the specified features. Supported values: gasless_execution, gasless_swap, fast_fill, gas_top_up, fixed_rate, app_fees, deposit_address, fee_sponsorship. */
                    features?: string;
                    /** @description When true, include pending requests permitted by your access scope and pending transactions for your own requests. Defaults to false. Does not enable authenticated fields or change access permissions; terminal requests remain eligible without this flag. */
                    includePendingRequests?: boolean;
                    /** @description When true, include fields available only to the authenticating integrator for their own requests. */
                    includeAuthenticatedData?: boolean;
                    /** @description Only effective when `id` is also provided. When true, returns the parent request AND any child requests. When false or omitted, only the exact `request_id` match is returned. */
                    includeChildRequests?: boolean;
                    /** @description JSON-encoded array of filter-group objects. Fields within each group are AND'd; groups are OR'd. Prefix a key with 'not:' to negate it (must_not). Values can be a scalar or an array (OR semantics within the field). Example: [{"depositAddress":"0xabc","originChainId":8453},{"depositAddress":"0x123","originChainId":1}]. Negation example: [{"not:status":"failure"}]. Array value example: [{"not:status":["failure","refund"]}]. A value of null is a null-check ("is empty"/"is not empty") instead of an equality test, for any key. Null-check example: [{"depositAddress":null}] (is empty / does not exist), [{"not:depositAddress":null}] (is not empty / exists). null cannot be combined with real values in an array. At most 50 distinct string values across id, term, and grouped id/term filters (including negations) are allowed; a top-level id with includeChildRequests is excluded from this limit. Requests are limited to the caller’s integrator and requests without an API key. A `referrer` key (or `not:referrer`) without top-level `apiKeyId` or `apiKey` limits that group to public keyless requests. Optional key parameters must contain keys owned by the authenticating integrator. Referrer groups also include matching public keyless requests regardless of age; groups without a referrer retain their existing scope unless a top-level referrer is supplied. */
                    filters?: string;
                };
                header: {
                    /** @description API key for authentication. */
                    "x-api-key": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            requests?: {
                                id?: string;
                                /** @enum {string} */
                                status?: "refund" | "waiting" | "depositing" | "failure" | "pending" | "submitted" | "success";
                                user?: string;
                                recipient?: string;
                                sender?: string | null;
                                /** @description The address refunds are sent to for deposit-address transactions. Null when not specified. */
                                refundTo?: string | null;
                                /** @description Regenerated requestId that now owns the sweep/fill for a superseded deposit-address request. Currently only set for Bitcoin (BVM) deposit-address requests. */
                                supersededByRequestId?: string | null;
                                /** @description Persisted duplicate-deposit refund relationships, or null when none are recorded. Links can exist before a refund completes; check each linked request's status for its outcome. */
                                duplicateDeposits?: {
                                    /** @description Original request associated with this duplicate-deposit refund request, or null for a parent request. */
                                    parentRequestId?: string | null;
                                    /** @description Request IDs tracking refunds for duplicate deposits on this request. */
                                    refundRequestIds?: string[];
                                } | null;
                                depositAddress?: {
                                    address?: string;
                                    /** @enum {string} */
                                    type?: "strict" | "open";
                                    depositor?: string | null;
                                    depositTxHash?: string | null;
                                    /** @description Origin-chain address that can recover deposit-address funds if the recipient wallet is later blocked. Null when not specified. */
                                    recoveryAddress?: string | null;
                                } | null;
                                data?: {
                                    /**
                                     * @description Claim status stored on the request. New claims are recorded by a background job after recovery executes on the Hub; this does not confirm withdrawal to the user's wallet. Older records may predate recovery confirmation. Null when no claim status has been recorded. Historical claims require a separate backfill. Updated asynchronously after indexing.
                                     * @enum {string|null}
                                     */
                                    claimStatus?: "unclaimed" | "claimed" | null;
                                    /**
                                     * @description Withdrawal inferred from the Hub balance for confirmed claims. Withdrawn means the depositor's Hub balance for this token is zero; not_withdrawn means it is nonzero. Cached for up to three minutes. Balances are shared across deposits; this does not confirm receipt in the destination wallet. Null if not claimed or the balance lookup or deposit identity is unavailable or ambiguous.
                                     * @enum {string|null}
                                     */
                                    withdrawalStatus?: "not_withdrawn" | "withdrawn" | null;
                                    slippageTolerance?: string;
                                    /** @enum {string|null} */
                                    failReason?: "UNKNOWN" | "SLIPPAGE" | "AMOUNT_TOO_LOW_TO_REFUND" | "DEPOSIT_ADDRESS_MISMATCH" | "DEPOSIT_CHAIN_MISMATCH" | "INCORRECT_DEPOSIT_CURRENCY" | "DOUBLE_SPEND" | "SOLVER_CAPACITY_EXCEEDED" | "SOLVER_BALANCE_TOO_LOW" | "DEPOSITED_AMOUNT_TOO_LOW_TO_FILL" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "NO_QUOTES" | "MISSING_REVERT_DATA" | "REVERSE_SWAP_FAILED" | "GENERATE_SWAP_FAILED" | "TOO_LITTLE_RECEIVED" | "EXECUTION_REVERTED" | "NEW_CALLDATA_INCLUDES_HIGHER_RENT_FEE" | "TRANSACTION_REVERTED" | "TRANSACTION_TOO_LARGE" | "ORIGIN_CURRENCY_MISMATCH" | "NO_INTERNAL_SWAP_ROUTES_FOUND" | "SWAP_USES_TOO_MUCH_GAS" | "INSUFFICIENT_FUNDS_FOR_RENT" | "SPONSOR_BALANCE_TOO_LOW" | "ORDER_EXPIRED" | "ORDER_IS_CANCELLED" | "TRANSFER_FROM_FAILED" | "TRANSFER_FAILED" | "SIGNATURE_EXPIRED" | "INVALID_SIGNATURE" | "INSUFFICIENT_NATIVE_TOKENS_SUPPLIED" | "TRANSFER_AMOUNT_EXCEEDS_ALLOWANCE" | "TRANSFER_AMOUNT_EXCEEDS_BALANCE" | "INVALID_SENDER" | "ACCOUNT_ABSTRACTION_INVALID_NONCE" | "ACCOUNT_ABSTRACTION_SIGNATURE_ERROR" | "SEAPORT_INEXACT_FRACTION" | "TOKEN_NOT_TRANSFERABLE" | "ZERO_SELL_AMOUNT" | "MINT_NOT_ACTIVE" | "ERC_1155_TOO_MANY_REQUESTED" | "INCORRECT_PAYMENT" | "INVALID_GAS_PRICE" | "FLUID_DEX_ERROR" | "ORDER_ALREADY_FILLED" | "SEAPORT_INVALID_FULFILLER" | "INVALID_SIGNER" | "MINT_QUANTITY_EXCEEDS_MAX_PER_WALLET" | "MINT_QUANTITY_EXCEEDS_MAX_SUPPLY" | "JUPITER_INVALID_TOKEN_ACCOUNT" | "INVALID_NONCE" | "ACCOUNT_ABSTRACTION_GAS_LIMIT" | "CONTRACT_PAUSED" | "SWAP_IMPACT_TOO_HIGH" | "INSUFFICIENT_POOL_LIQUIDITY" | "POOL_CAP_EXCEEDED" | "TTL_EXPIRED" | "DEPOSIT_CONFIRMATION_TIMEOUT" | "ORPHANED_DEPOSIT_REFUND" | "GASLESS_PERMIT_BALANCE_TOO_LOW" | "MANUAL_ADMIN_REFUND" | "QUOTED_GAS_LIMIT_EXCEEDED" | "DESTINATION_TOKEN_TRANSFER_REJECTED" | "DEPOSIT_REORGED" | "BLOCKED_WALLET" | "PROTOCOL_DEADLINE_EXPIRED" | "TRANSACTION_NOT_INCLUDED" | "TRANSACTION_SUBMISSION_FAILED" | "N/A" | null;
                                    /** @enum {string|null} */
                                    refundFailReason?: "AMOUNT_TOO_LOW_TO_REFUND" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "SWAP_CURRENCY_NOT_ON_ORIGIN" | "REFUND_RECIPIENT_IS_VASP" | "REFUND_RECIPIENT_IS_BLOCKED" | "MANUAL_REFUND_REQUIRED" | null;
                                    /**
                                     * @description Raw contract output for debugging only; do not show it to end users. The decoded revert reason when a failed or refunded request reverted on chain or in simulation: the Error(string) message, Panic(0x..) code, known custom error name, or 4-byte selector of an unknown custom error. Sanitized for safety because contracts can embed phishing links: limited to printable ASCII, URLs with a scheme, www prefix, IP address, port or path are removed, and dots in bare domains and dotted names are replaced with underscores so they can't be rendered as links (e.g. claim.store becomes claim_store and SafeMath.sub becomes SafeMath_sub). Truncated to 128 characters. Null when no revert data was captured or the request has not failed.
                                     * @example TRANSFER_FROM_FAILED
                                     */
                                    revertReason?: string | null;
                                    failedTxHash?: string;
                                    failedTxBlockNumber?: number;
                                    failedCallData?: {
                                        from?: string;
                                        to?: string;
                                        data?: string;
                                        value?: string;
                                    };
                                    usesExternalLiquidity?: boolean;
                                    timeEstimate?: number | null;
                                    triggeredByFastFill?: boolean | null;
                                    inTxs?: {
                                        txHash?: string;
                                        fee?: string;
                                        feeUsd?: string;
                                        block?: number;
                                        type?: string;
                                        chainId?: number;
                                        timestamp?: number;
                                        /** @enum {string} */
                                        status?: "success" | "failure";
                                        data?: unknown;
                                        stateChanges?: unknown;
                                    }[];
                                    outTxs?: {
                                        txHash?: string;
                                        fee?: string;
                                        feeUsd?: string;
                                        block?: number;
                                        type?: string;
                                        chainId?: number;
                                        timestamp?: number;
                                        /** @enum {string} */
                                        status?: "success" | "failure";
                                        data?: unknown;
                                        stateChanges?: unknown;
                                    }[];
                                    appFees?: {
                                        quoted?: {
                                            recipient?: string | null;
                                            bps?: string | null;
                                            amount?: string | null;
                                            amountFormatted?: string | null;
                                        }[];
                                        actual?: {
                                            recipient?: string | null;
                                            bps?: string | null;
                                            amount?: string | null;
                                            amountFormatted?: string | null;
                                            amountUsd?: string | null;
                                        }[];
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                    };
                                    /** @description Granular fee sponsorship details derived from the solver's internal sponsorship resolution. */
                                    feeSponsorship?: {
                                        /** @description The quote-time sponsorship expectation for the request. */
                                        quoted?: {
                                            /** @description The normalized sponsorship buckets selected for this request. */
                                            selectedComponents: ("execution" | "swap" | "platform" | "app" | "rent")[];
                                            /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                            maxSubsidizationAmount?: string;
                                            /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                            subsidizationBps?: number;
                                            /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                            capHit: boolean;
                                            /** @description Per-bucket sponsorship details for the five sponsorable fee components. */
                                            components: {
                                                /** @description Execution fee sponsorship details. */
                                                execution: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                                /** @description Swap fee sponsorship details. */
                                                swap: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                                /** @description Platform fee sponsorship details. */
                                                platform: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                                /** @description App fee sponsorship details. */
                                                app: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                                /** @description Solana ATA rent sponsorship details. */
                                                rent: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                            };
                                            /** @description The total amount sponsored for this phase. */
                                            sponsoredTotal: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The total amount the user paid across the sponsorable fee buckets for this phase. */
                                            userPaysTotal: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                        };
                                        /** @description The post-solve sponsorship outcome recorded for the request. */
                                        actual?: {
                                            /** @description The normalized sponsorship buckets selected for this request. */
                                            selectedComponents: ("execution" | "swap" | "platform" | "app" | "rent")[];
                                            /** @description The requested sponsorship cap in USD micro-units, when one was configured for the request. */
                                            maxSubsidizationAmount?: string;
                                            /** @description The requested share of each selected fee bucket the sponsor covers, in bps (10000 = 100%), when one was configured for the request. */
                                            subsidizationBps?: number;
                                            /** @description Whether the configured sponsorship cap limited the selected fee buckets for this phase. */
                                            capHit: boolean;
                                            /** @description Per-bucket sponsorship details for the five sponsorable fee components. */
                                            components: {
                                                /** @description Execution fee sponsorship details. */
                                                execution: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                                /** @description Swap fee sponsorship details. */
                                                swap: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                                /** @description Platform fee sponsorship details. */
                                                platform: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                                /** @description App fee sponsorship details. */
                                                app: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                                /** @description Solana ATA rent sponsorship details. */
                                                rent: {
                                                    /** @description Whether this fee bucket was selected for sponsorship. */
                                                    selected: boolean;
                                                    /** @description The full amount charged for this fee bucket. */
                                                    total: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket covered by the sponsor. */
                                                    sponsored: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                    /** @description The portion of this fee bucket that remained user-paid. */
                                                    userPays: {
                                                        amount?: string | null;
                                                        amountFormatted?: string | null;
                                                        amountUsd?: string | null;
                                                        minimumAmount?: string | null;
                                                    };
                                                };
                                            };
                                            /** @description The total amount sponsored for this phase. */
                                            sponsoredTotal: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description The total amount the user paid across the sponsorable fee buckets for this phase. */
                                            userPaysTotal: {
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                                amountUsd?: string | null;
                                                minimumAmount?: string | null;
                                            };
                                            /** @description How much the sponsor ultimately paid, denominated in the sponsor payment currency. */
                                            sponsorPayment?: {
                                                /** @description The sponsor payment amount. */
                                                amount: string;
                                                /** @description The sponsor payment currency address. */
                                                address: string;
                                                /** @description The sponsor payment chain id. */
                                                chainId: number;
                                            };
                                        };
                                        /** @description The currency in which all sponsorship amounts are denominated. Shared across all nested amount objects. */
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                    } | null;
                                    /** @description Breakdown of fees by component, with quoted and actual values */
                                    fees?: {
                                        /** @description Fees as estimated at quote time */
                                        quoted?: {
                                            /** @description Cost to execute a swap or bridge depending on available liquidity. Negative USD values represent costs; positive USD values represent network rewards for improving liquidity distribution. */
                                            swap?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                            /** @description Fees paid to cover transaction execution costs */
                                            execution?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                            /** @description Fees paid to the protocol */
                                            platform?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                            /** @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app */
                                            app?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                            /** @description Fees paid by a sponsor for this request */
                                            sponsored?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                        };
                                        /** @description Fees as computed at fill time */
                                        actual?: {
                                            /** @description Cost to execute a swap or bridge depending on available liquidity. Negative USD values represent costs; positive USD values represent network rewards for improving liquidity distribution. */
                                            swap?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                            /** @description Fees paid to cover transaction execution costs */
                                            execution?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                            /** @description Fees paid to the protocol */
                                            platform?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                            /** @description Fees paid to the app. Currency will be the same as the relayer fee currency. This needs to be claimed later by the app owner and is not immediately distributed to the app */
                                            app?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                            /** @description Fees paid by a sponsor for this request */
                                            sponsored?: {
                                                usd?: string | null;
                                                amount?: string | null;
                                                amountFormatted?: string | null;
                                            };
                                        };
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                    } | null;
                                    /** @description Platform fee — only returned when the caller authenticates as the request's creator integrator. */
                                    platformFee?: {
                                        bucket?: string;
                                        ruleId?: string;
                                        relayFeeBps?: number;
                                        integratorFeeBps?: number;
                                        totalFeeBps?: number;
                                        relayFee?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        integratorFee?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        totalPlatformFee?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        integratorFeeRecipient?: string | null;
                                    } | null;
                                    /** @description Referrer — only returned when the caller authenticates as the request's creator integrator. */
                                    referrer?: string | null;
                                    /** @description Fixed-spread deal ID, returned only for your own requests with includeAuthenticatedData=true. Null when no deal ID was recorded. */
                                    fixedSpreadDealId?: string | null;
                                    /** @description Durable App attribution, returned only for your own requests with includeAuthenticatedData=true. Null when historical attribution is unavailable. */
                                    appId?: string | null;
                                    /** @description The integrator that originated the request — only returned for authorized callers. Null when attribution is unavailable. */
                                    integrator?: {
                                        id: string;
                                        name: string | null;
                                    } | null;
                                    appName?: string | null;
                                    /** @description API key name — only returned when the caller authenticates as the request's creator integrator. */
                                    apiKeyName?: string | null;
                                    /** @description Address(es) that failed wallet screening and caused a BLOCKED_WALLET failure. Only returned when the caller authenticates as the request's creator integrator. Never includes screening-provider scores or reasons. */
                                    blockedAddresses?: string[] | null;
                                    route?: {
                                        includedSwapSources?: string[];
                                        includedOriginSwapSources?: string[];
                                        includedDestinationSwapSources?: string[];
                                        quoted?: {
                                            origin?: {
                                                inputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                } | null;
                                                outputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                } | null;
                                                router?: string;
                                            } | null;
                                            destination?: {
                                                inputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                } | null;
                                                outputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                } | null;
                                                router?: string;
                                            } | null;
                                        } | null;
                                        actual?: {
                                            origin?: {
                                                inputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                } | null;
                                                outputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                } | null;
                                                router?: string;
                                            } | null;
                                            destination?: {
                                                inputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                } | null;
                                                outputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                } | null;
                                                router?: string;
                                                currencyGasTopup?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                        metadata?: {
                                                            logoURI?: string;
                                                            verified?: boolean;
                                                            isNative?: boolean;
                                                        };
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                    amountUsd?: string;
                                                    minimumAmount?: string;
                                                };
                                            } | null;
                                            rate?: string;
                                        } | null;
                                    } | null;
                                    /** @description Oracle price snapshot at quote time, only returned for fixed-BPS oracle integrators. */
                                    quoteOraclePrice?: {
                                        rate?: string;
                                        observedAt?: string;
                                        inputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                        outputCurrency?: {
                                            currency?: {
                                                chainId?: number;
                                                address?: string;
                                                symbol?: string;
                                                name?: string;
                                                decimals?: number;
                                                metadata?: {
                                                    logoURI?: string;
                                                    verified?: boolean;
                                                    isNative?: boolean;
                                                };
                                            };
                                            amount?: string;
                                            amountFormatted?: string;
                                            amountUsd?: string;
                                            minimumAmount?: string;
                                        };
                                    } | null;
                                    refundCurrencyData?: {
                                        currency?: {
                                            chainId?: number;
                                            address?: string;
                                            symbol?: string;
                                            name?: string;
                                            decimals?: number;
                                            metadata?: {
                                                logoURI?: string;
                                                verified?: boolean;
                                                isNative?: boolean;
                                            };
                                        };
                                        amount?: string;
                                        amountFormatted?: string;
                                        amountUsd?: string;
                                        minimumAmount?: string;
                                    } | null;
                                    externalMetadata?: {
                                        moonpayId?: string | null;
                                    };
                                };
                                protocol?: {
                                    /** @description The protocol-level deposit identifier passed as `bytes32 id` to the Relay Depository. */
                                    orderId?: string;
                                    /** @enum {string} */
                                    hubType?: "onchain";
                                    isWithdrawable?: boolean;
                                    solver?: {
                                        address?: string;
                                        protocolChainId?: string;
                                        chainId?: number;
                                    };
                                    deposit?: {
                                        origin?: {
                                            amount?: string;
                                            chainId?: number;
                                            currency?: string;
                                            depositor?: string;
                                            depository?: string;
                                            onchainId?: string;
                                            transactionId?: string;
                                        };
                                        relay?: {
                                            amount?: string;
                                            chainId?: number;
                                            currency?: string;
                                            hash?: string;
                                            /** @enum {string} */
                                            operation?: "mint";
                                            tokenMetadata?: {
                                                decimals?: number;
                                                name?: string;
                                                symbol?: string;
                                            };
                                        };
                                        attestation?: {
                                            execution?: {
                                                actions?: string[];
                                                idempotencyKey?: string;
                                            };
                                            attestations?: {
                                                oracleChainId?: string;
                                                oracleContract?: string;
                                                signerAddress?: string;
                                                signature?: string;
                                            }[];
                                        };
                                    };
                                    settlement?: {
                                        destination?: {
                                            fills?: {
                                                chainId?: number;
                                                transactionId?: string;
                                            }[];
                                            refunds?: {
                                                chainId?: number;
                                                transactionId?: string;
                                            }[];
                                        };
                                        relay?: {
                                            amount?: string;
                                            chainId?: number;
                                            currency?: string;
                                            hash?: string;
                                            /** @enum {string} */
                                            operation?: "transfer" | "burn" | "mixed";
                                            solver?: string;
                                            tokenMetadata?: {
                                                decimals?: number;
                                                name?: string;
                                                symbol?: string;
                                            };
                                        };
                                        attestation?: {
                                            execution?: {
                                                actions?: string[];
                                                idempotencyKey?: string;
                                            };
                                            attestations?: {
                                                oracleChainId?: string;
                                                oracleContract?: string;
                                                signerAddress?: string;
                                                signature?: string;
                                            }[];
                                        };
                                    };
                                } | null;
                                requestType?: string | null;
                                features?: ("gasless_execution" | "gasless_swap" | "fast_fill" | "gas_top_up" | "fixed_rate" | "app_fees" | "deposit_address" | "fee_sponsorship")[];
                                createdAt?: string;
                                updatedAt?: string;
                            }[];
                            continuation?: string;
                            /** @description Total count of requests matching the given filters. Only present when `includeTotal` was true. */
                            total?: number;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/requests/metadata": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description API key of the integrator that created the request. Required. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        requestId: string;
                        additionalMetadata: {
                            moonPayId: string;
                        };
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                403: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/published-requests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List published requests across integrators
         * @description Returns the public subset of requests/v3 for terminal requests at least one minute old. Requires a valid API key; private chains require an explicit grant. Private fields and filters are unavailable.
         */
        get: {
            parameters: {
                query?: {
                    term?: string;
                    id?: string;
                    orderId?: string;
                    depositTxHash?: string;
                    fillTxHash?: string;
                    refundTxHash?: string;
                    user?: string;
                    recipient?: string;
                    originChainId?: number;
                    destinationChainId?: number;
                    status?: "success" | "failure" | "refund" | "pending" | "depositing";
                    currencyInChainId?: number;
                    currencyOutChainId?: number;
                    currencyInAddress?: string;
                    currencyOutAddress?: string;
                    currencyInSymbol?: string;
                    currencyOutSymbol?: string;
                    chainId?: number;
                    privateChainsToInclude?: string;
                    startTimestamp?: number;
                    endTimestamp?: number;
                    startBlock?: number;
                    endBlock?: number;
                    /** @description JSON array of OR groups. Fields within a group are ANDed. Supports not: prefixes, arrays, and null checks for public identity, status, chain, and currency filters. */
                    filters?: string;
                    sortBy?: "createdAt" | "updatedAt";
                    sortDirection?: "asc" | "desc";
                    includeTotal?: boolean;
                    limit?: number;
                    continuation?: string;
                };
                header?: {
                    /** @description Required API key. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            requests: {
                                id?: string;
                                /** @enum {string} */
                                status?: "success" | "failure" | "refund";
                                user?: string;
                                recipient?: string | null;
                                sender?: string | null;
                                createdAt?: string;
                                updatedAt?: string;
                                data?: {
                                    inTxs?: {
                                        txHash?: string;
                                        fee?: string;
                                        block?: number;
                                        type?: string;
                                        chainId?: number;
                                        timestamp?: number;
                                        /** @enum {string} */
                                        status?: "success" | "failure";
                                        data?: {
                                            from?: string;
                                            to?: string;
                                            data?: string;
                                            value?: string;
                                        } | null;
                                        stateChanges?: {
                                            address?: string;
                                            change?: {
                                                kind?: string;
                                                balanceDiff?: string;
                                                data?: {
                                                    tokenAddress?: string;
                                                    tokenKind?: string;
                                                    tokenId?: string;
                                                };
                                            };
                                        }[];
                                    }[];
                                    outTxs?: {
                                        txHash?: string;
                                        fee?: string;
                                        block?: number;
                                        type?: string;
                                        chainId?: number;
                                        timestamp?: number;
                                        /** @enum {string} */
                                        status?: "success" | "failure";
                                        data?: {
                                            from?: string;
                                            to?: string;
                                            data?: string;
                                            value?: string;
                                        } | null;
                                        stateChanges?: {
                                            address?: string;
                                            change?: {
                                                kind?: string;
                                                balanceDiff?: string;
                                                data?: {
                                                    tokenAddress?: string;
                                                    tokenKind?: string;
                                                    tokenId?: string;
                                                };
                                            };
                                        }[];
                                    }[];
                                    route?: {
                                        actual?: {
                                            origin?: {
                                                inputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                } | null;
                                                outputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                } | null;
                                            } | null;
                                            destination?: {
                                                inputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                } | null;
                                                outputCurrency?: {
                                                    currency?: {
                                                        chainId?: number;
                                                        address?: string;
                                                        symbol?: string;
                                                        name?: string;
                                                        decimals?: number;
                                                    };
                                                    amount?: string;
                                                    amountFormatted?: string;
                                                } | null;
                                            } | null;
                                        } | null;
                                    } | null;
                                };
                                protocol?: {
                                    orderId?: string;
                                    solver?: {
                                        address?: string;
                                    };
                                    deposit?: {
                                        origin?: {
                                            amount?: string;
                                            chainId?: number;
                                            currency?: string;
                                            depositor?: string;
                                            depository?: string;
                                            onchainId?: string;
                                            transactionId?: string;
                                        } | null;
                                    };
                                    settlement?: {
                                        destination?: {
                                            fills?: {
                                                chainId?: number;
                                                transactionId?: string;
                                            }[];
                                            refunds?: {
                                                chainId?: number;
                                                transactionId?: string;
                                            }[];
                                        };
                                    };
                                } | null;
                            }[];
                            continuation?: string;
                            total?: number;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                            errorData?: unknown;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                            errorData?: unknown;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                            errorData?: unknown;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                429: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                            errorData?: unknown;
                            requestId?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode?: string;
                            errorData?: unknown;
                            requestId?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/requests/exports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header: {
                    "x-dev-portal-key": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        columns?: ("status" | "requestId" | "description" | "origin" | "destination" | "senderRecipient" | "timestamp" | "refund" | "failedReason" | "refundReason" | "revShareUsd" | "appFeesUsd")[];
                        requesterId: string;
                        deliveryContext: string;
                        exportId: string;
                        filters: {
                            /** @description Filter requests by wallet address — matches requests where this address is the sender or the deposit-address depositor. */
                            user?: string;
                            /** @description Broad term search across request ID, wallet, deposit address, and all transaction hashes (deposit, fill, refund, failed, and chain entry transaction IDs). Use `id`, `depositTxHash`, `fillTxHash`, or `refundTxHash` for targeted single-field lookups. */
                            term?: string;
                            /** @description Filter by requestId — the Relay-level intent identifier returned by the quote API. */
                            id?: string;
                            /** @description Filter by protocol-level orderId. */
                            orderId?: string;
                            /** @description Filter by deposit transaction hash. */
                            depositTxHash?: string;
                            /** @description Filter by fill transaction hash. */
                            fillTxHash?: string;
                            /** @description Filter by refund transaction hash. */
                            refundTxHash?: string;
                            /** @description Filter requests where this is the origin chain. */
                            originChainId?: number;
                            /** @description Filter requests where this is the destination chain. Requests are limited to the caller’s integrator and requests without an API key. */
                            destinationChainId?: number;
                            /** @description Get all requests for a single chain in either direction. Overridden by originChainId / destinationChainId. Requests are limited to the caller’s integrator and requests without an API key. */
                            chainId?: number;
                            /** @description Comma-separated list of private chain UUIDs to include in results. */
                            privateChainsToInclude?: string;
                            /** @description Filter requests associated with this deposit address. */
                            depositAddress?: string;
                            /** @description Filter requests where this address is the recipient. */
                            recipient?: string;
                            /** @enum {string} */
                            status?: "success" | "failure" | "refund";
                            /**
                             * @description Filter requests by failure reason. Only returns requests that failed with this specific reason.
                             * @enum {string}
                             */
                            failReason?: "UNKNOWN" | "SLIPPAGE" | "AMOUNT_TOO_LOW_TO_REFUND" | "DEPOSIT_ADDRESS_MISMATCH" | "DEPOSIT_CHAIN_MISMATCH" | "INCORRECT_DEPOSIT_CURRENCY" | "DOUBLE_SPEND" | "SOLVER_CAPACITY_EXCEEDED" | "SOLVER_BALANCE_TOO_LOW" | "DEPOSITED_AMOUNT_TOO_LOW_TO_FILL" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "NO_QUOTES" | "MISSING_REVERT_DATA" | "REVERSE_SWAP_FAILED" | "GENERATE_SWAP_FAILED" | "TOO_LITTLE_RECEIVED" | "EXECUTION_REVERTED" | "NEW_CALLDATA_INCLUDES_HIGHER_RENT_FEE" | "TRANSACTION_REVERTED" | "TRANSACTION_TOO_LARGE" | "ORIGIN_CURRENCY_MISMATCH" | "NO_INTERNAL_SWAP_ROUTES_FOUND" | "SWAP_USES_TOO_MUCH_GAS" | "INSUFFICIENT_FUNDS_FOR_RENT" | "SPONSOR_BALANCE_TOO_LOW" | "ORDER_EXPIRED" | "ORDER_IS_CANCELLED" | "TRANSFER_FROM_FAILED" | "TRANSFER_FAILED" | "SIGNATURE_EXPIRED" | "INVALID_SIGNATURE" | "INSUFFICIENT_NATIVE_TOKENS_SUPPLIED" | "TRANSFER_AMOUNT_EXCEEDS_ALLOWANCE" | "TRANSFER_AMOUNT_EXCEEDS_BALANCE" | "INVALID_SENDER" | "ACCOUNT_ABSTRACTION_INVALID_NONCE" | "ACCOUNT_ABSTRACTION_SIGNATURE_ERROR" | "SEAPORT_INEXACT_FRACTION" | "TOKEN_NOT_TRANSFERABLE" | "ZERO_SELL_AMOUNT" | "MINT_NOT_ACTIVE" | "ERC_1155_TOO_MANY_REQUESTED" | "INCORRECT_PAYMENT" | "INVALID_GAS_PRICE" | "FLUID_DEX_ERROR" | "ORDER_ALREADY_FILLED" | "SEAPORT_INVALID_FULFILLER" | "INVALID_SIGNER" | "MINT_QUANTITY_EXCEEDS_MAX_PER_WALLET" | "MINT_QUANTITY_EXCEEDS_MAX_SUPPLY" | "JUPITER_INVALID_TOKEN_ACCOUNT" | "INVALID_NONCE" | "ACCOUNT_ABSTRACTION_GAS_LIMIT" | "CONTRACT_PAUSED" | "SWAP_IMPACT_TOO_HIGH" | "INSUFFICIENT_POOL_LIQUIDITY" | "POOL_CAP_EXCEEDED" | "TTL_EXPIRED" | "DEPOSIT_CONFIRMATION_TIMEOUT" | "ORPHANED_DEPOSIT_REFUND" | "GASLESS_PERMIT_BALANCE_TOO_LOW" | "MANUAL_ADMIN_REFUND" | "QUOTED_GAS_LIMIT_EXCEEDED" | "DESTINATION_TOKEN_TRANSFER_REJECTED" | "DEPOSIT_REORGED" | "BLOCKED_WALLET" | "PROTOCOL_DEADLINE_EXPIRED" | "TRANSACTION_NOT_INCLUDED" | "TRANSACTION_SUBMISSION_FAILED" | "N/A";
                            /**
                             * @description Filter requests by refund failure reason.
                             * @enum {string}
                             */
                            refundFailReason?: "AMOUNT_TOO_LOW_TO_REFUND" | "NEGATIVE_NEW_AMOUNT_AFTER_FEES" | "SWAP_CURRENCY_NOT_ON_ORIGIN" | "REFUND_RECIPIENT_IS_VASP" | "REFUND_RECIPIENT_IS_BLOCKED" | "MANUAL_REFUND_REQUIRED";
                            /** @description Filter requests by API key. Accepts a single value or a comma-separated list (OR matching). Maximum 50 values across apiKey and apiKeyId. */
                            apiKey?: string;
                            /** @description Filter by App IDs (app_id_<uuid>, comma-separated, maximum 50) owned by your integrator. Matches indexed App attribution across current and revoked keys. */
                            appId?: string;
                            /** @description Filter by API key IDs (lowercase key_id_<uuid>, comma-separated), owned by your integrator. OR matching with apiKey; maximum 50 values combined. */
                            apiKeyId?: string;
                            /** @description Filter requests by requestType (case-insensitive). Supported values: Bridge, Crosschain Swap, Same-chain Swap, Send, Wrap, Unwrap, Call. */
                            requestType?: string;
                            /** @description Filter requests by the exact `referrer` value supplied at quote time. Without `apiKeyId` or `apiKey`, returns only matching public keyless requests. Every supplied key must belong to the authenticating integrator. Includes matching requests for the selected keys and public requests with neither a recorded API key nor a legacy fill API key, regardless of age. Existing visibility restrictions still apply; public requests are not assigned to your integrator. */
                            referrer?: string;
                            /** @description Filter by origin currency chain ID. */
                            currencyInChainId?: number;
                            /** @description Filter by destination currency chain ID. Requests are limited to the caller’s integrator and requests without an API key. */
                            currencyOutChainId?: number;
                            /** @description Filter by origin currency contract address. */
                            currencyInAddress?: string;
                            /** @description Filter by destination currency contract address. Requests are limited to the caller’s integrator and requests without an API key. */
                            currencyOutAddress?: string;
                            /** @description Filter by origin currency symbol (e.g. USDC). Case-insensitive; matches across all chains. */
                            currencyInSymbol?: string;
                            /** @description Filter by destination currency symbol (e.g. USDC). Case-insensitive; matches across all chains. Requests are limited to the caller’s integrator and requests without an API key. */
                            currencyOutSymbol?: string;
                            /** @enum {string} */
                            sortBy?: "createdAt" | "updatedAt" | "amountUsd";
                            /**
                             * @description Sort direction (default: desc for time fields, asc for amountUsd).
                             * @enum {string}
                             */
                            sortDirection?: "asc" | "desc";
                            /** @description Filter requests with createdAt ≥ this Unix timestamp (seconds). Applied to updatedAt instead when sortBy=updatedAt. */
                            startTimestamp?: number;
                            /** @description Filter requests with createdAt ≤ this Unix timestamp (seconds). Applied to updatedAt instead when sortBy=updatedAt. */
                            endTimestamp?: number;
                            /** @description Filter by chain entry block number (inclusive lower bound). When originChainId is also set, scoped to origin-chain entries only. */
                            startBlock?: number;
                            /** @description Filter by chain entry block number (inclusive upper bound). When originChainId is also set, scoped to origin-chain entries only. */
                            endBlock?: number;
                            /** @description Filter requests with currencyIn.amountUsd ≥ this value. */
                            amountUsdMin?: number;
                            /** @description Filter requests with currencyIn.amountUsd ≤ this value. */
                            amountUsdMax?: number;
                            /** @description Filter requests with total app fees USD ≥ this value. */
                            appFeesAmountUsdMin?: number;
                            /** @description Filter requests with total app fees USD ≤ this value. */
                            appFeesAmountUsdMax?: number;
                            /** @description Filter requests with fill time ≥ this value (seconds). */
                            fillTimeMin?: number;
                            /** @description Filter requests with fill time ≤ this value (seconds). */
                            fillTimeMax?: number;
                            /** @description Comma-separated feature flags to filter by. Requests must have at least one of the specified features. Supported values: gasless_execution, gasless_swap, fast_fill, gas_top_up, fixed_rate, app_fees, deposit_address, fee_sponsorship. */
                            features?: string;
                            /** @description Only effective when `id` is also provided. When true, returns the parent request AND any child requests. When false or omitted, only the exact `request_id` match is returned. */
                            includeChildRequests?: boolean;
                            /** @description JSON-encoded array of filter-group objects. Fields within each group are AND'd; groups are OR'd. Prefix a key with 'not:' to negate it (must_not). Values can be a scalar or an array (OR semantics within the field). Example: [{"depositAddress":"0xabc","originChainId":8453},{"depositAddress":"0x123","originChainId":1}]. Negation example: [{"not:status":"failure"}]. Array value example: [{"not:status":["failure","refund"]}]. A value of null is a null-check ("is empty"/"is not empty") instead of an equality test, for any key. Null-check example: [{"depositAddress":null}] (is empty / does not exist), [{"not:depositAddress":null}] (is not empty / exists). null cannot be combined with real values in an array. At most 50 distinct string values across id, term, and grouped id/term filters (including negations) are allowed; a top-level id with includeChildRequests is excluded from this limit. Requests are limited to the caller’s integrator and requests without an API key. A `referrer` key (or `not:referrer`) without top-level `apiKeyId` or `apiKey` limits that group to public keyless requests. Optional key parameters must contain keys owned by the authenticating integrator. Referrer groups also include matching public keyless requests regardless of age; groups without a referrer retain their existing scope unless a top-level referrer is supplied. */
                            filters?: string;
                            apiKeyIds?: string[];
                            appIds?: string[];
                        };
                    };
                };
            };
            responses: {
                /** @description Default Response */
                202: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            exportId: string;
                            /** @enum {string} */
                            status: "queued" | "processing" | "ready" | "failed";
                            /** Format: date-time */
                            createdAt: string;
                            maxRows: number;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/requests/exports/{id}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query: {
                    token: string;
                };
                header?: never;
                path: {
                    id: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                302: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/transactions/index": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        chainId: string;
                        txHash: string;
                        requestId?: string;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                503: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/transactions/single": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        requestId: string;
                        chainId: string;
                        tx: string;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/transactions/deposit-address/reindex": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Re-checks the balances of a previously-registered deposit address and queues a withdrawal for any currency with a non-zero balance. Useful when funds were sent to a deposit address but the normal indexer flow did not pick them up. For a Deposit Address V2 address, queues a search for recent deposit transactions instead, at most once per hour for each currency. */
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /** @description Chain ID the deposit address was originally registered on. */
                        chainId: number;
                        /** @description The deposit address to reindex. */
                        depositAddress: string;
                        /** @description Deprecated. No longer supported on this endpoint. */
                        sweep?: boolean;
                        /** @description Chain ID to reindex on, when different from `chainId`. Use this if funds landed on a chain other than the one the deposit address was registered on. Defaults to `chainId`. */
                        targetChainId?: number;
                        /** @description Address of a specific currency to reindex. Defaults to checking every depositable currency on the chain. */
                        currency?: string;
                        /** @description Deposit Address V2 only. Transaction to reindex. Without it, the endpoint finds recent deposit transactions itself. */
                        txHash?: string;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Human-readable summary of the reindex outcome. */
                            message?: string;
                            /** @description Currencies for which a withdrawal was queued. */
                            triggeredCurrencies?: {
                                /** @description Currency address. */
                                currency?: string;
                                /** @description Currency symbol. */
                                symbol?: string;
                                /** @description Balance found at the deposit address, in the currency's smallest unit. */
                                balance?: string;
                            }[];
                            /** @description Total number of currencies whose balance was checked. */
                            checkedCurrencies?: number;
                            /** @description Number of currencies whose balance check failed. */
                            failedCurrencies?: number;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Reason the request was rejected. */
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                403: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description The caller is not permitted to reindex this deposit address. */
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description No deposit address was found for the given `chainId` and `depositAddress`. */
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                409: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Deposit Address V2 only. The transaction is still pending. */
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                429: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description The deposit address was reindexed too recently. */
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                503: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Transient failure. */
                            message?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/swap-sources": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    /** @description Chain ID to get swap sources for */
                    chainId?: number;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description An array of swap sources */
                            sources?: string[];
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Descriptive error message */
                            message?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/loadforge.txt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Verification string */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": string;
                    };
                };
                /** @description Default Response */
                404: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/currencies/v1": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @deprecated */
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": {
                        /** @description Return default currencies */
                        defaultList?: boolean;
                        /** @description Chain IDs to search for currencies */
                        chainIds?: number[];
                        /** @description Search term for currencies */
                        term?: string;
                        /** @description Address of the currency contract */
                        address?: string;
                        /** @description ID to search for a currency group */
                        currencyId?: string;
                        /** @description Filter by currency symbol */
                        symbol?: string;
                        /** @description Filter by currency group ID */
                        groupID?: string;
                        /** @description List of token addresses, like: chainId:address */
                        tokens?: string[];
                        /** @description Filter verified currencies */
                        verified?: boolean;
                        /** @description Limit the number of results */
                        limit?: number;
                        /** @description Include all chains for a currency when filtering by chainId and address */
                        includeAllChains?: boolean;
                        /** @description Uses 3rd party API's to search for a token, in case relay does not have it indexed */
                        useExternalSearch?: boolean;
                        /** @description Returns only currencies supported with deposit address bridging */
                        depositAddressOnly?: boolean;
                    };
                };
            };
            responses: {
                /** @description List of currencies */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            groupID?: string;
                            chainId?: number;
                            address?: string;
                            symbol?: string;
                            name?: string;
                            decimals?: number;
                            /** @enum {string} */
                            vmType?: "bvm" | "evm" | "svm" | "tvm" | "tonvm" | "hypevm" | "lvm" | "xrpvm" | "hederavm" | "atlasvm";
                            metadata?: {
                                logoURI?: string;
                                verified?: boolean;
                                isNative?: boolean;
                            };
                        }[][];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/currencies/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": {
                        /** @description Return default currencies */
                        defaultList?: boolean;
                        /** @description Chain IDs to search for currencies */
                        chainIds?: number[];
                        /** @description Search term for currencies */
                        term?: string;
                        /** @description Address of the currency contract */
                        address?: string;
                        /** @description ID to search for a currency */
                        currencyId?: string;
                        /** @description Filter by currency symbol */
                        symbol?: string;
                        /** @description Filter by currency group ID */
                        groupID?: string;
                        /** @description List of token addresses, like: chainId:address */
                        tokens?: string[];
                        /** @description Filter verified currencies */
                        verified?: boolean;
                        /**
                         * @description Limit the number of results
                         * @default 20
                         */
                        limit?: number;
                        /** @description Include all chains for a currency when filtering by chainId and address */
                        includeAllChains?: boolean;
                        /** @description Uses 3rd party API's to search for a token, in case relay does not have it indexed */
                        useExternalSearch?: boolean;
                        /** @description Returns eligible deposit-address input currencies for the caller's DA mode. Eligibility does not guarantee availability for every destination and amount. */
                        depositAddressOnly?: boolean;
                    };
                };
            };
            responses: {
                /** @description List of currencies */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            chainId?: number;
                            address?: string;
                            symbol?: string;
                            name?: string;
                            decimals?: number;
                            /** @enum {string} */
                            vmType?: "bvm" | "evm" | "svm" | "tvm" | "tonvm" | "hypevm" | "lvm" | "xrpvm" | "hederavm" | "atlasvm";
                            metadata?: {
                                logoURI?: string;
                                verified?: boolean;
                                isNative?: boolean;
                                /** @description Present when the token is a tokenized real-world asset. Omitted for other tokens and for tokens that could not be classified. */
                                rwa?: {
                                    /**
                                     * @description Kind of asset the token represents, or null when unknown.
                                     * @enum {string|null}
                                     */
                                    assetType?: "stock" | "etf" | "pre_ipo" | "commodity" | "treasury" | null;
                                    /** @description Issuer of the tokenized asset, or null when unknown. */
                                    issuer?: string | null;
                                } | null;
                            };
                        }[];
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/currencies/token/price": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @deprecated */
        get: {
            parameters: {
                query: {
                    /** @description Token address to get price for */
                    address: string;
                    /** @description Chain ID of the token */
                    chainId: number;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Token price in USD */
                            price?: number;
                            deprecation?: {
                                message: string;
                                deprecatedAt: string;
                                throttledFrom?: string;
                                sunsetAt?: string;
                                successor?: string;
                                migrationGuide: string;
                            };
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Error message */
                            error?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/currencies/token/price/v2": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query: {
                    /** @description Token address to get price for */
                    address: string;
                    /** @description Chain ID of the token */
                    chainId: number;
                };
                header?: {
                    /** @description Optional API key for authentication and higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Token price in USD */
                            price?: string;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Error message */
                            error?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/currencies/trending": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    chainId?: number;
                    sortBy?: "relay24hBuyTxCount" | "relay24hBuyUsdVolume" | "coingecko6hTrending";
                    limit?: number;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description List of currencies */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            chainId?: number;
                            address?: string;
                            symbol?: string;
                            name?: string;
                            decimals?: number;
                            /** @enum {string} */
                            vmType?: "bvm" | "evm" | "svm" | "tvm" | "tonvm" | "hypevm" | "lvm" | "xrpvm" | "hederavm" | "atlasvm";
                            metadata?: {
                                logoURI?: string;
                                verified?: boolean;
                                isNative?: boolean;
                            };
                        }[];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chains/{chainId}/currencies/{address}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    chainId: number;
                    address: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            chainId?: number;
                            address?: string;
                            symbol?: string;
                            name?: string;
                            decimals?: number;
                            /** @enum {string} */
                            vmType?: "bvm" | "evm" | "svm" | "tvm" | "tonvm" | "hypevm" | "lvm" | "xrpvm" | "hederavm" | "atlasvm";
                            metadata?: {
                                logoURI?: string;
                                verified?: boolean;
                                isNative?: boolean;
                            };
                            price?: number;
                            marketCap?: string;
                            fdv?: string;
                            liquidity?: string;
                            codexChainName?: string;
                            codexChainShortName?: string;
                            createdAt?: number;
                            socialLinks?: {
                                website?: string;
                                twitter?: string;
                                coingecko?: string;
                                discord?: string;
                            };
                            volume?: {
                                "24h"?: {
                                    usd?: number;
                                };
                            };
                            priceChange?: {
                                "5m"?: string;
                                "1h"?: string;
                                "4h"?: string;
                                "24h"?: string;
                            };
                            pair?: {
                                address?: string;
                                token0?: {
                                    address?: string;
                                    symbol?: string;
                                    metadata?: {
                                        logoURI?: string;
                                    };
                                };
                                token1?: {
                                    address?: string;
                                    symbol?: string;
                                    metadata?: {
                                        logoURI?: string;
                                    };
                                };
                            };
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Error message */
                            message?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chains/{chainId}/currencies/{address}/chart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: {
                    /** @description Timeframe for chart data can be either of the following */
                    timeframe?: "5M" | "1H" | "4H" | "24H" | "7D" | "30D" | "MAX";
                };
                header?: never;
                path: {
                    chainId: number;
                    address: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            traders?: number[];
                            transactions?: number[];
                            t?: number[];
                            o?: number[];
                            h?: number[];
                            l?: number[];
                            c?: number[];
                            volume?: string[];
                            buyers?: number[];
                            buys?: number[];
                            buyVolume?: string[];
                            sellers?: number[];
                            sells?: number[];
                            sellVolume?: string[];
                            sumTraders?: number;
                            sumNonUniqueTraders?: number;
                            sumSellers?: number;
                            sumBuyers?: number;
                            sumTransactions?: number;
                            sumSells?: number;
                            sumBuys?: number;
                            sumVolume?: string;
                            sumSellVolume?: string;
                            sumBuyVolume?: string;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            /** @description Error message */
                            message?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/currencies/classifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            major: string[];
                            stable: string[];
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/provision/chain": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header: {
                    "X-RELAY-INTEGRATION-SECRET": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        chainId: number;
                        parentChainId: number;
                        /** @enum {string} */
                        type: "OPTIMISM" | "ARBITRUM";
                        name: string;
                        rpc: string;
                        ws: string;
                        explorer?: string;
                        logoUrl?: string;
                        iconurl?: string;
                        brandColor?: string;
                        nativeCurrency: {
                            name?: string;
                            symbol?: string;
                            decimals?: number;
                            contract?: string;
                        };
                        contracts: Record<string, never>;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            id?: string;
                            status?: string;
                            etaSeconds?: number;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            code?: string;
                            status?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            code?: string;
                            status?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            code?: string;
                            status?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sanctioned/{address}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    address: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            sanctioned?: boolean;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/wallets/screen": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header: {
                    /** @description Required API key for authentication. Contact the team for getting an API Key */
                    "x-api-key": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        wallets: {
                            address?: string;
                            chainId?: string;
                        }[];
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            wallets?: unknown[];
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/wallets/screen/override": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        wallet: string;
                        chainId?: string;
                        /** @enum {string} */
                        action: "ALLOW" | "BLOCK" | "NONE";
                        reason?: string;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            /** @enum {string} */
                            errorCode?: "PROTECTED_RELAY_ADDRESS";
                            errorData?: {
                                address: string;
                                addressTypes: string[];
                                chainIds: number[];
                            };
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/wallets/screen/info": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query: {
                    wallet: string;
                    chainId?: string;
                    source?: string;
                    forceScreen?: boolean;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            isBlocked?: boolean;
                            isTrmBlocked?: boolean | null;
                            isVasp?: boolean | null;
                            trmBlockReasons?: {
                                category?: string;
                                /** @enum {string} */
                                severity?: "unknown" | "low" | "medium" | "high" | "severe";
                                /** @enum {string|null} */
                                riskType?: "OWNERSHIP" | "COUNTERPARTY" | "INDIRECT" | null;
                            }[];
                            isHackBountyBlocked?: boolean;
                            isChainalysisBlocked?: boolean;
                            isOstiumBlocked?: boolean;
                            hermod?: {
                                isBlocked?: boolean;
                                threatLevel?: number | null;
                                hitUuid?: string | null;
                                sanctioned?: string | null;
                            };
                            override?: string;
                            reason?: string | null;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/withdrawals/attest-deposit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        chainId: number;
                        gateway?: boolean;
                        transactionId: string;
                        hints?: {
                            "atlas-vm"?: {
                                depositor: string;
                            };
                        };
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            success: boolean;
                            execution: {
                                chainId: number;
                                oracleAddress: string;
                                idempotencyKey: string;
                            };
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/withdrawals/request": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        chainId: string;
                        currency: string;
                        amount: string;
                        ownerChainId: string;
                        owner: string;
                        recipient: string;
                        nonce?: string;
                        additionalData?: unknown;
                        signature?: string;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content?: never;
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/withdrawals/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query: {
                    id: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            status?: string;
                            transaction?: {
                                [key: string]: unknown;
                            } | null;
                            withdrawal?: {
                                [key: string]: unknown;
                            } | null;
                            txHash?: string | null;
                            reason?: string | null;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/withdrawals/balances": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Lists credited Hub balances for one recovery owner. Excludes deposits awaiting attestation or recovery; discovery is eventually consistent. */
        get: {
            parameters: {
                query: {
                    recoveryAddress: string;
                    ownerChainId: number;
                    limit?: number;
                    continuation?: string;
                };
                header?: {
                    /** @description Optional API key for higher rate limits. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            balances: {
                                hubTokenId: string;
                                currency: {
                                    chainId: number;
                                    address: string;
                                    name: string | null;
                                    symbol: string | null;
                                    decimals: number | null;
                                } | null;
                                amount: string;
                                amountFormatted: string | null;
                                amountUsd: string | null;
                            }[];
                            continuation: string | null;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/access-tokens": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Exchange a tier 2+ backend API key for a 15-minute public API session JWT. */
        post: {
            parameters: {
                query?: never;
                header: {
                    "x-api-key": string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: {
                content: {
                    "application/json": Record<string, never>;
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            token: string;
                            /** @enum {string} */
                            tokenType: "Bearer";
                            /** Format: date-time */
                            expiresAt: string;
                            /** @enum {string} */
                            scope: "public-api";
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                401: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                403: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                429: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                        };
                    };
                };
                /** @description Default Response */
                500: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message?: string;
                            errorCode?: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/metrics/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description Get API call counts for the authenticated API key, or owned keys and Apps using x-dev-portal-key. Rows are grouped by API key, endpoint, status code, and error code. */
        get: {
            parameters: {
                query?: {
                    /** @description Time bucket granularity. minutely defaults to last 24h, hourly to last 7d, daily to last 14d. */
                    granularity?: "minutely" | "hourly" | "daily";
                    /** @description Start of the query window as a Unix timestamp (seconds). Defaults based on granularity. */
                    startTimestamp?: number;
                    /** @description End of the query window as a Unix timestamp (seconds). Defaults to now. */
                    endTimestamp?: number;
                    /** @description Filter metrics by API key. Accepts a single value or a comma-separated list (e.g. key1,key2) — results include metrics matching any of the supplied keys. Maximum 50 values across apiKey, apiKeyId and appId. */
                    apiKey?: string;
                    /** @description Filter metrics by API key IDs (key_id_<uuid>, comma-separated) owned by your integrator when using x-dev-portal-key. OR matching with apiKey and appId; maximum 50 values combined. */
                    apiKeyId?: string;
                    /** @description Filter by owned Apps (app_id_<uuid>, comma-separated); requires x-dev-portal-key. Includes all current keys, including inactive keys. OR matching with apiKey and apiKeyId; maximum 50 filter values combined before expanding Apps to keys. Rows remain grouped by API key. App attribution is resolved at read time: hard-deleted keys drop out and reassigned keys attribute all retained usage to their current App. Retention is 24h minutely, 7d hourly, and 14d daily. */
                    appId?: string;
                };
                header?: {
                    /** @description Integrator portal credential required for appId filtering. */
                    "x-dev-portal-key"?: string;
                    /** @description Integrator API key. */
                    "x-api-key"?: string;
                };
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            metrics?: {
                                apiKey?: string;
                                apiKeyId?: string | null;
                                appId?: string | null;
                                timestamp?: string;
                                endpoint?: string;
                                statusCode?: number;
                                /** @description Only present on rows where statusCode is 400. Contains the machine-readable error code (e.g. AMOUNT_TOO_LOW). */
                                errorCode?: string;
                                count?: number;
                            }[];
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/protocol/executions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path: {
                    id: string;
                };
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            execution: {
                                chainId: number;
                                oracleAddress: string;
                                idempotencyKey: string;
                            };
                            /** @enum {string} */
                            status: "unknown" | "pending" | "executed" | "failed";
                            txHash: string | null;
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                        };
                    };
                };
                /** @description Default Response */
                503: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                        };
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/protocol/transfers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody: {
                content: {
                    "application/json": {
                        /** Format: uuid */
                        requestId: string;
                        asset: {
                            chainId: number;
                            currency: string;
                            gateway?: boolean;
                        };
                        owner: {
                            chainId: number;
                            address: string;
                            signature?: string;
                        };
                        amount: string;
                        recipient: string;
                        expiration?: number;
                    };
                };
            };
            responses: {
                /** @description Default Response */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            execution: {
                                chainId: number;
                                oracleAddress: string;
                                idempotencyKey: string;
                            };
                            /** @enum {string} */
                            status: "awaiting_signature" | "pending" | "executed" | "failed";
                            txHash: string | null;
                            signing?: {
                                message: string;
                                expiration: number;
                            };
                        };
                    };
                };
                /** @description Default Response */
                400: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                        };
                    };
                };
                /** @description Default Response */
                503: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": {
                            message: string;
                            errorCode: string;
                        };
                    };
                };
            };
        };
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: never;
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    listOrders: {
        parameters: {
            query?: {
                orderId?: string;
                /** @description Only the orders created by this app of the integrator */
                appId?: string;
                user?: string;
                /** @description Comma-separated order statuses */
                status?: string;
                originChainId?: number;
                destinationChainId?: number;
                limit?: number;
                continuation?: string;
                /** @description Unix seconds; filters on the sortBy field */
                startTimestamp?: number;
                /** @description Unix seconds; filters on the sortBy field */
                endTimestamp?: number;
                sortBy?: "createdAt" | "updatedAt";
                sortDirection?: "asc" | "desc";
            };
            header?: {
                /** @description API key for authentication. */
                "x-api-key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Default Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        orders: {
                            id?: string;
                            /** @description The id the integrator gave the order at create; null when it gave none */
                            clientOrderId?: string | null;
                            /** @description EIP-712 hash of the order the user signs */
                            orderHash?: string;
                            /** @enum {string} */
                            type?: "limit";
                            /** @enum {string} */
                            status?: "pending" | "open" | "processing" | "requires_action" | "closed";
                            /**
                             * @description How a closed order ended; null until the order closes. `cancelled` and `expired` also cover an order whose funds were pulled and sent back, which `refundedAmount` shows. An order whose funds can be neither delivered nor sent back does not close: it stays `requires_action`
                             * @enum {string|null}
                             */
                            outcome?: "filled" | "cancelled" | "expired" | null;
                            /**
                             * @description Who cancelled the order: `requested` by its owner, `access_revoked` when its app lost access to limit orders; null unless the outcome is `cancelled`
                             * @enum {string|null}
                             */
                            cancellationReason?: "requested" | "access_revoked" | null;
                            /**
                             * @description What Relay has to do before the order can close: `compliance_review` of a wallet check that stopped its fill, or a `manual_refund` of funds whose refund could not be sent; null unless the status is `requires_action`
                             * @enum {string|null}
                             */
                            requiredAction?: "compliance_review" | "manual_refund" | null;
                            user?: string;
                            recipient?: string;
                            refundTo?: string;
                            /** @enum {string} */
                            side?: "buy" | "sell";
                            targetCurrency?: string;
                            targetChainId?: number;
                            settlementCurrency?: string;
                            settlementChainId?: number;
                            targetPrice?: string;
                            originChainId?: number;
                            originCurrency?: string;
                            destinationChainId?: number;
                            destinationCurrency?: string;
                            amount?: string;
                            appFees?: {
                                recipient?: string;
                                fee?: string;
                            }[];
                            subsidizeFees?: boolean;
                            sponsoredFeeComponents?: ("execution" | "swap" | "relay" | "app" | "rent")[];
                            maxSubsidizationAmount?: string;
                            subsidizationBps?: number;
                            fees?: {
                                gas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayer?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayerGas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayerService?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                app?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                subsidized?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                            };
                            createdAt?: string;
                            updatedAt?: string;
                            expiresAt?: string;
                            closedAt?: string | null;
                            /** @description The requests that moved the order's funds */
                            requestIds?: string[];
                            /** @description Base units of the destination currency delivered to the recipient */
                            filledAmount?: string;
                            /** @description Base units refunded, in the currency the order's funds were held in when the refund was sent: the origin currency, or the currency an origin swap converted it to */
                            refundedAmount?: string;
                            /** @description Base units withdrawn by the owner, in the currency the order's funds were held in */
                            withdrawnAmount?: string;
                            /** @description What the owner still has to sign or send for the order, in order; empty when nothing is asked of the owner */
                            steps?: {
                                /** @enum {string} */
                                id?: "approve" | "authorize" | "cancel" | "withdraw";
                                action?: string;
                                description?: string;
                                /** @enum {string} */
                                kind?: "transaction" | "signature";
                                /** @enum {string} */
                                status?: "incomplete" | "complete";
                                data?: {
                                    [key: string]: unknown;
                                };
                                check?: {
                                    endpoint?: string;
                                    method?: string;
                                };
                            }[];
                            /** @description The latest check of the order's price; null until the order is checked for the first time */
                            latestPriceCheck?: {
                                /** @description USD per whole unit of the target currency before the relayer and app fees; null when the order could not be quoted or a fee has no USD amount */
                                marketPrice?: string | null;
                                /** @description USD per whole unit of the target currency after all fees, which is what `targetPrice` is compared with; null when the order could not be quoted */
                                allInPrice?: string | null;
                                /**
                                 * @description Why the check did not start a fill: the all-in price is short of `targetPrice`, no route quotes the order, or the user's balance or Permit2 allowance is below the order's amount; null when the check found nothing that stops the fill, which the order then starts unless it closed meanwhile
                                 * @enum {string|null}
                                 */
                                reason?: "price_not_reached" | "no_route" | "insufficient_balance" | "insufficient_allowance" | null;
                                checkedAt?: string;
                            } | null;
                            /** @description The check whose all-in price came closest to `targetPrice`: the one with the best all-in price so far, the highest for a sell and the lowest for a buy, and the latest of several at that price. Once a check reached `targetPrice` this is the check furthest past it. Null until a check has an all-in price */
                            closestPriceCheck?: {
                                /** @description USD per whole unit of the target currency before the relayer and app fees; null when the order could not be quoted or a fee has no USD amount */
                                marketPrice?: string | null;
                                /** @description USD per whole unit of the target currency after all fees, which is what `targetPrice` is compared with; null when the order could not be quoted */
                                allInPrice?: string | null;
                                /**
                                 * @description Why the check did not start a fill: the all-in price is short of `targetPrice`, no route quotes the order, or the user's balance or Permit2 allowance is below the order's amount; null when the check found nothing that stops the fill, which the order then starts unless it closed meanwhile
                                 * @enum {string|null}
                                 */
                                reason?: "price_not_reached" | "no_route" | "insufficient_balance" | "insufficient_allowance" | null;
                                checkedAt?: string;
                            } | null;
                        }[];
                        continuation?: string;
                        /**
                         * @description Only with `orderId`, for the `check` of the `authorize` step: `waiting` until the order is signed, `success` once it is, `failure` when it closed unsigned
                         * @enum {string}
                         */
                        status?: "waiting" | "success" | "failure";
                        /** @description Only with `orderId`. Always empty: signing an order sends no transaction */
                        txHashes?: string[];
                    };
                };
            };
            /** @description Default Response */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
        };
    };
    createOrder: {
        parameters: {
            query?: never;
            header?: {
                /** @description API key for authentication. */
                "x-api-key"?: string;
                /** @description Makes a retried create safe: the same key and body return the first order, the same key with another body is rejected. Scoped to the integrator */
                "idempotency-key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    type: "limit";
                    /** @description Funds the order on the origin chain and signs it */
                    user: string;
                    /** @description Receives the output; defaults to user */
                    recipient?: string;
                    /** @description Receives refunds on the origin chain; defaults to user */
                    refundTo?: string;
                    /** @enum {string} */
                    side: "buy" | "sell";
                    /** @description Currency to buy or sell */
                    targetCurrency: string;
                    targetChainId: number;
                    /** @description An accepted stablecoin */
                    settlementCurrency: string;
                    settlementChainId: number;
                    /** @description USD per unit of targetCurrency, all-in. Sell: minimum net proceeds per unit. Buy: maximum total cost per unit */
                    targetPrice: string;
                    /** @description Base units of the currency spent: targetCurrency for a sell, settlementCurrency for a buy */
                    amount: string;
                    /**
                     * Format: date-time
                     * @description RFC 3339 time at which the order expires; at least 15 minutes and at most 7 days from now
                     */
                    expiresAt: string;
                    appFees?: {
                        recipient: string;
                        fee: string;
                    }[];
                    subsidizeFees?: boolean;
                    /** @description Requires subsidizeFees; defaults to all but rent */
                    sponsoredFeeComponents?: ("execution" | "swap" | "relay" | "app" | "rent")[];
                    maxSubsidizationAmount?: string;
                    subsidizationBps?: number;
                    /** @description The integrator's own id for the order; an integrator can use each id once */
                    clientOrderId?: string;
                    /** @description Testing only: every fill fails after the order's funds are pulled, so Relay holds them until the order is cancelled or expires */
                    forceFailure?: boolean;
                };
            };
        };
        responses: {
            /** @description Default Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        order: {
                            id?: string;
                            /** @description The id the integrator gave the order at create; null when it gave none */
                            clientOrderId?: string | null;
                            /** @description EIP-712 hash of the order the user signs */
                            orderHash?: string;
                            /** @enum {string} */
                            type?: "limit";
                            /** @enum {string} */
                            status?: "pending" | "open" | "processing" | "requires_action" | "closed";
                            /**
                             * @description How a closed order ended; null until the order closes. `cancelled` and `expired` also cover an order whose funds were pulled and sent back, which `refundedAmount` shows. An order whose funds can be neither delivered nor sent back does not close: it stays `requires_action`
                             * @enum {string|null}
                             */
                            outcome?: "filled" | "cancelled" | "expired" | null;
                            /**
                             * @description Who cancelled the order: `requested` by its owner, `access_revoked` when its app lost access to limit orders; null unless the outcome is `cancelled`
                             * @enum {string|null}
                             */
                            cancellationReason?: "requested" | "access_revoked" | null;
                            /**
                             * @description What Relay has to do before the order can close: `compliance_review` of a wallet check that stopped its fill, or a `manual_refund` of funds whose refund could not be sent; null unless the status is `requires_action`
                             * @enum {string|null}
                             */
                            requiredAction?: "compliance_review" | "manual_refund" | null;
                            user?: string;
                            recipient?: string;
                            refundTo?: string;
                            /** @enum {string} */
                            side?: "buy" | "sell";
                            targetCurrency?: string;
                            targetChainId?: number;
                            settlementCurrency?: string;
                            settlementChainId?: number;
                            targetPrice?: string;
                            originChainId?: number;
                            originCurrency?: string;
                            destinationChainId?: number;
                            destinationCurrency?: string;
                            amount?: string;
                            appFees?: {
                                recipient?: string;
                                fee?: string;
                            }[];
                            subsidizeFees?: boolean;
                            sponsoredFeeComponents?: ("execution" | "swap" | "relay" | "app" | "rent")[];
                            maxSubsidizationAmount?: string;
                            subsidizationBps?: number;
                            fees?: {
                                gas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayer?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayerGas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayerService?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                app?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                subsidized?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                            };
                            createdAt?: string;
                            updatedAt?: string;
                            expiresAt?: string;
                            closedAt?: string | null;
                            /** @description The requests that moved the order's funds */
                            requestIds?: string[];
                            /** @description Base units of the destination currency delivered to the recipient */
                            filledAmount?: string;
                            /** @description Base units refunded, in the currency the order's funds were held in when the refund was sent: the origin currency, or the currency an origin swap converted it to */
                            refundedAmount?: string;
                            /** @description Base units withdrawn by the owner, in the currency the order's funds were held in */
                            withdrawnAmount?: string;
                            /** @description What the owner still has to sign or send for the order, in order; empty when nothing is asked of the owner */
                            steps?: {
                                /** @enum {string} */
                                id?: "approve" | "authorize" | "cancel" | "withdraw";
                                action?: string;
                                description?: string;
                                /** @enum {string} */
                                kind?: "transaction" | "signature";
                                /** @enum {string} */
                                status?: "incomplete" | "complete";
                                data?: {
                                    [key: string]: unknown;
                                };
                                check?: {
                                    endpoint?: string;
                                    method?: string;
                                };
                            }[];
                            /** @description The latest check of the order's price; null until the order is checked for the first time */
                            latestPriceCheck?: {
                                /** @description USD per whole unit of the target currency before the relayer and app fees; null when the order could not be quoted or a fee has no USD amount */
                                marketPrice?: string | null;
                                /** @description USD per whole unit of the target currency after all fees, which is what `targetPrice` is compared with; null when the order could not be quoted */
                                allInPrice?: string | null;
                                /**
                                 * @description Why the check did not start a fill: the all-in price is short of `targetPrice`, no route quotes the order, or the user's balance or Permit2 allowance is below the order's amount; null when the check found nothing that stops the fill, which the order then starts unless it closed meanwhile
                                 * @enum {string|null}
                                 */
                                reason?: "price_not_reached" | "no_route" | "insufficient_balance" | "insufficient_allowance" | null;
                                checkedAt?: string;
                            } | null;
                            /** @description The check whose all-in price came closest to `targetPrice`: the one with the best all-in price so far, the highest for a sell and the lowest for a buy, and the latest of several at that price. Once a check reached `targetPrice` this is the check furthest past it. Null until a check has an all-in price */
                            closestPriceCheck?: {
                                /** @description USD per whole unit of the target currency before the relayer and app fees; null when the order could not be quoted or a fee has no USD amount */
                                marketPrice?: string | null;
                                /** @description USD per whole unit of the target currency after all fees, which is what `targetPrice` is compared with; null when the order could not be quoted */
                                allInPrice?: string | null;
                                /**
                                 * @description Why the check did not start a fill: the all-in price is short of `targetPrice`, no route quotes the order, or the user's balance or Permit2 allowance is below the order's amount; null when the check found nothing that stops the fill, which the order then starts unless it closed meanwhile
                                 * @enum {string|null}
                                 */
                                reason?: "price_not_reached" | "no_route" | "insufficient_balance" | "insufficient_allowance" | null;
                                checkedAt?: string;
                            } | null;
                        };
                    };
                };
            };
            /** @description Default Response */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        /**
                         * @description `NO_QUOTES` stands for every reason the order could not be quoted that has no code of its own here; the message says which
                         * @enum {string}
                         */
                        errorCode?: "INVALID_REQUEST_PARAMS" | "INVALID_ADDRESS" | "UNSUPPORTED_CURRENCY" | "UNSUPPORTED_ROUTE" | "AMOUNT_TOO_LOW" | "NO_QUOTES" | "INSUFFICIENT_FUNDS" | "MAX_OPEN_ORDERS_REACHED" | "MAX_OPEN_ORDER_PAIRS_REACHED" | "IDEMPOTENCY_KEY_REUSED" | "CLIENT_ORDER_ID_EXISTS" | "UNAUTHORIZED" | "FORBIDDEN" | "UNKNOWN_ERROR";
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        /**
                         * @description `NO_QUOTES` stands for every reason the order could not be quoted that has no code of its own here; the message says which
                         * @enum {string}
                         */
                        errorCode?: "INVALID_REQUEST_PARAMS" | "INVALID_ADDRESS" | "UNSUPPORTED_CURRENCY" | "UNSUPPORTED_ROUTE" | "AMOUNT_TOO_LOW" | "NO_QUOTES" | "INSUFFICIENT_FUNDS" | "MAX_OPEN_ORDERS_REACHED" | "MAX_OPEN_ORDER_PAIRS_REACHED" | "IDEMPOTENCY_KEY_REUSED" | "CLIENT_ORDER_ID_EXISTS" | "UNAUTHORIZED" | "FORBIDDEN" | "UNKNOWN_ERROR";
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        /**
                         * @description `NO_QUOTES` stands for every reason the order could not be quoted that has no code of its own here; the message says which
                         * @enum {string}
                         */
                        errorCode?: "INVALID_REQUEST_PARAMS" | "INVALID_ADDRESS" | "UNSUPPORTED_CURRENCY" | "UNSUPPORTED_ROUTE" | "AMOUNT_TOO_LOW" | "NO_QUOTES" | "INSUFFICIENT_FUNDS" | "MAX_OPEN_ORDERS_REACHED" | "MAX_OPEN_ORDER_PAIRS_REACHED" | "IDEMPOTENCY_KEY_REUSED" | "CLIENT_ORDER_ID_EXISTS" | "UNAUTHORIZED" | "FORBIDDEN" | "UNKNOWN_ERROR";
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        /**
                         * @description `NO_QUOTES` stands for every reason the order could not be quoted that has no code of its own here; the message says which
                         * @enum {string}
                         */
                        errorCode?: "INVALID_REQUEST_PARAMS" | "INVALID_ADDRESS" | "UNSUPPORTED_CURRENCY" | "UNSUPPORTED_ROUTE" | "AMOUNT_TOO_LOW" | "NO_QUOTES" | "INSUFFICIENT_FUNDS" | "MAX_OPEN_ORDERS_REACHED" | "MAX_OPEN_ORDER_PAIRS_REACHED" | "IDEMPOTENCY_KEY_REUSED" | "CLIENT_ORDER_ID_EXISTS" | "UNAUTHORIZED" | "FORBIDDEN" | "UNKNOWN_ERROR";
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        /**
                         * @description `NO_QUOTES` stands for every reason the order could not be quoted that has no code of its own here; the message says which
                         * @enum {string}
                         */
                        errorCode?: "INVALID_REQUEST_PARAMS" | "INVALID_ADDRESS" | "UNSUPPORTED_CURRENCY" | "UNSUPPORTED_ROUTE" | "AMOUNT_TOO_LOW" | "NO_QUOTES" | "INSUFFICIENT_FUNDS" | "MAX_OPEN_ORDERS_REACHED" | "MAX_OPEN_ORDER_PAIRS_REACHED" | "IDEMPOTENCY_KEY_REUSED" | "CLIENT_ORDER_ID_EXISTS" | "UNAUTHORIZED" | "FORBIDDEN" | "UNKNOWN_ERROR";
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
        };
    };
    signOrder: {
        parameters: {
            query?: {
                /** @description The permit signature, where every step `post` takes it. Required unless the body carries it */
                signature?: string;
            };
            header?: {
                /** @description API key for authentication. */
                "x-api-key"?: string;
            };
            path: {
                orderId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The permit signature, read only when the query carries none. Required when the query has no signature */
                    signature?: string;
                } | null;
            };
        };
        responses: {
            /** @description Default Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        order: {
                            id?: string;
                            /** @description The id the integrator gave the order at create; null when it gave none */
                            clientOrderId?: string | null;
                            /** @description EIP-712 hash of the order the user signs */
                            orderHash?: string;
                            /** @enum {string} */
                            type?: "limit";
                            /** @enum {string} */
                            status?: "pending" | "open" | "processing" | "requires_action" | "closed";
                            /**
                             * @description How a closed order ended; null until the order closes. `cancelled` and `expired` also cover an order whose funds were pulled and sent back, which `refundedAmount` shows. An order whose funds can be neither delivered nor sent back does not close: it stays `requires_action`
                             * @enum {string|null}
                             */
                            outcome?: "filled" | "cancelled" | "expired" | null;
                            /**
                             * @description Who cancelled the order: `requested` by its owner, `access_revoked` when its app lost access to limit orders; null unless the outcome is `cancelled`
                             * @enum {string|null}
                             */
                            cancellationReason?: "requested" | "access_revoked" | null;
                            /**
                             * @description What Relay has to do before the order can close: `compliance_review` of a wallet check that stopped its fill, or a `manual_refund` of funds whose refund could not be sent; null unless the status is `requires_action`
                             * @enum {string|null}
                             */
                            requiredAction?: "compliance_review" | "manual_refund" | null;
                            user?: string;
                            recipient?: string;
                            refundTo?: string;
                            /** @enum {string} */
                            side?: "buy" | "sell";
                            targetCurrency?: string;
                            targetChainId?: number;
                            settlementCurrency?: string;
                            settlementChainId?: number;
                            targetPrice?: string;
                            originChainId?: number;
                            originCurrency?: string;
                            destinationChainId?: number;
                            destinationCurrency?: string;
                            amount?: string;
                            appFees?: {
                                recipient?: string;
                                fee?: string;
                            }[];
                            subsidizeFees?: boolean;
                            sponsoredFeeComponents?: ("execution" | "swap" | "relay" | "app" | "rent")[];
                            maxSubsidizationAmount?: string;
                            subsidizationBps?: number;
                            fees?: {
                                gas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayer?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayerGas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayerService?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                app?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                subsidized?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                            };
                            createdAt?: string;
                            updatedAt?: string;
                            expiresAt?: string;
                            closedAt?: string | null;
                            /** @description The requests that moved the order's funds */
                            requestIds?: string[];
                            /** @description Base units of the destination currency delivered to the recipient */
                            filledAmount?: string;
                            /** @description Base units refunded, in the currency the order's funds were held in when the refund was sent: the origin currency, or the currency an origin swap converted it to */
                            refundedAmount?: string;
                            /** @description Base units withdrawn by the owner, in the currency the order's funds were held in */
                            withdrawnAmount?: string;
                            /** @description What the owner still has to sign or send for the order, in order; empty when nothing is asked of the owner */
                            steps?: {
                                /** @enum {string} */
                                id?: "approve" | "authorize" | "cancel" | "withdraw";
                                action?: string;
                                description?: string;
                                /** @enum {string} */
                                kind?: "transaction" | "signature";
                                /** @enum {string} */
                                status?: "incomplete" | "complete";
                                data?: {
                                    [key: string]: unknown;
                                };
                                check?: {
                                    endpoint?: string;
                                    method?: string;
                                };
                            }[];
                            /** @description The latest check of the order's price; null until the order is checked for the first time */
                            latestPriceCheck?: {
                                /** @description USD per whole unit of the target currency before the relayer and app fees; null when the order could not be quoted or a fee has no USD amount */
                                marketPrice?: string | null;
                                /** @description USD per whole unit of the target currency after all fees, which is what `targetPrice` is compared with; null when the order could not be quoted */
                                allInPrice?: string | null;
                                /**
                                 * @description Why the check did not start a fill: the all-in price is short of `targetPrice`, no route quotes the order, or the user's balance or Permit2 allowance is below the order's amount; null when the check found nothing that stops the fill, which the order then starts unless it closed meanwhile
                                 * @enum {string|null}
                                 */
                                reason?: "price_not_reached" | "no_route" | "insufficient_balance" | "insufficient_allowance" | null;
                                checkedAt?: string;
                            } | null;
                            /** @description The check whose all-in price came closest to `targetPrice`: the one with the best all-in price so far, the highest for a sell and the lowest for a buy, and the latest of several at that price. Once a check reached `targetPrice` this is the check furthest past it. Null until a check has an all-in price */
                            closestPriceCheck?: {
                                /** @description USD per whole unit of the target currency before the relayer and app fees; null when the order could not be quoted or a fee has no USD amount */
                                marketPrice?: string | null;
                                /** @description USD per whole unit of the target currency after all fees, which is what `targetPrice` is compared with; null when the order could not be quoted */
                                allInPrice?: string | null;
                                /**
                                 * @description Why the check did not start a fill: the all-in price is short of `targetPrice`, no route quotes the order, or the user's balance or Permit2 allowance is below the order's amount; null when the check found nothing that stops the fill, which the order then starts unless it closed meanwhile
                                 * @enum {string|null}
                                 */
                                reason?: "price_not_reached" | "no_route" | "insufficient_balance" | "insufficient_allowance" | null;
                                checkedAt?: string;
                            } | null;
                        };
                    };
                };
            };
            /** @description Default Response */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
        };
    };
    cancelOrder: {
        parameters: {
            query?: never;
            header?: {
                /** @description API key for authentication. */
                "x-api-key"?: string;
            };
            path: {
                orderId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /**
                     * @description Also return the transaction that invalidates the order's Permit2 nonce
                     * @default false
                     */
                    onchain?: boolean;
                } | null;
            };
        };
        responses: {
            /** @description Default Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        order: {
                            id?: string;
                            /** @description The id the integrator gave the order at create; null when it gave none */
                            clientOrderId?: string | null;
                            /** @description EIP-712 hash of the order the user signs */
                            orderHash?: string;
                            /** @enum {string} */
                            type?: "limit";
                            /** @enum {string} */
                            status?: "pending" | "open" | "processing" | "requires_action" | "closed";
                            /**
                             * @description How a closed order ended; null until the order closes. `cancelled` and `expired` also cover an order whose funds were pulled and sent back, which `refundedAmount` shows. An order whose funds can be neither delivered nor sent back does not close: it stays `requires_action`
                             * @enum {string|null}
                             */
                            outcome?: "filled" | "cancelled" | "expired" | null;
                            /**
                             * @description Who cancelled the order: `requested` by its owner, `access_revoked` when its app lost access to limit orders; null unless the outcome is `cancelled`
                             * @enum {string|null}
                             */
                            cancellationReason?: "requested" | "access_revoked" | null;
                            /**
                             * @description What Relay has to do before the order can close: `compliance_review` of a wallet check that stopped its fill, or a `manual_refund` of funds whose refund could not be sent; null unless the status is `requires_action`
                             * @enum {string|null}
                             */
                            requiredAction?: "compliance_review" | "manual_refund" | null;
                            user?: string;
                            recipient?: string;
                            refundTo?: string;
                            /** @enum {string} */
                            side?: "buy" | "sell";
                            targetCurrency?: string;
                            targetChainId?: number;
                            settlementCurrency?: string;
                            settlementChainId?: number;
                            targetPrice?: string;
                            originChainId?: number;
                            originCurrency?: string;
                            destinationChainId?: number;
                            destinationCurrency?: string;
                            amount?: string;
                            appFees?: {
                                recipient?: string;
                                fee?: string;
                            }[];
                            subsidizeFees?: boolean;
                            sponsoredFeeComponents?: ("execution" | "swap" | "relay" | "app" | "rent")[];
                            maxSubsidizationAmount?: string;
                            subsidizationBps?: number;
                            fees?: {
                                gas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayer?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayerGas?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                relayerService?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                app?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                                subsidized?: {
                                    currency?: {
                                        chainId?: number;
                                        address?: string;
                                        symbol?: string;
                                        name?: string;
                                        decimals?: number;
                                        metadata?: {
                                            logoURI?: string;
                                            verified?: boolean;
                                            isNative?: boolean;
                                        };
                                    };
                                    amount?: string;
                                    amountFormatted?: string;
                                    amountUsd?: string;
                                    minimumAmount?: string;
                                };
                            };
                            createdAt?: string;
                            updatedAt?: string;
                            expiresAt?: string;
                            closedAt?: string | null;
                            /** @description The requests that moved the order's funds */
                            requestIds?: string[];
                            /** @description Base units of the destination currency delivered to the recipient */
                            filledAmount?: string;
                            /** @description Base units refunded, in the currency the order's funds were held in when the refund was sent: the origin currency, or the currency an origin swap converted it to */
                            refundedAmount?: string;
                            /** @description Base units withdrawn by the owner, in the currency the order's funds were held in */
                            withdrawnAmount?: string;
                            /** @description What the owner still has to sign or send for the order, in order; empty when nothing is asked of the owner */
                            steps?: {
                                /** @enum {string} */
                                id?: "approve" | "authorize" | "cancel" | "withdraw";
                                action?: string;
                                description?: string;
                                /** @enum {string} */
                                kind?: "transaction" | "signature";
                                /** @enum {string} */
                                status?: "incomplete" | "complete";
                                data?: {
                                    [key: string]: unknown;
                                };
                                check?: {
                                    endpoint?: string;
                                    method?: string;
                                };
                            }[];
                            /** @description The latest check of the order's price; null until the order is checked for the first time */
                            latestPriceCheck?: {
                                /** @description USD per whole unit of the target currency before the relayer and app fees; null when the order could not be quoted or a fee has no USD amount */
                                marketPrice?: string | null;
                                /** @description USD per whole unit of the target currency after all fees, which is what `targetPrice` is compared with; null when the order could not be quoted */
                                allInPrice?: string | null;
                                /**
                                 * @description Why the check did not start a fill: the all-in price is short of `targetPrice`, no route quotes the order, or the user's balance or Permit2 allowance is below the order's amount; null when the check found nothing that stops the fill, which the order then starts unless it closed meanwhile
                                 * @enum {string|null}
                                 */
                                reason?: "price_not_reached" | "no_route" | "insufficient_balance" | "insufficient_allowance" | null;
                                checkedAt?: string;
                            } | null;
                            /** @description The check whose all-in price came closest to `targetPrice`: the one with the best all-in price so far, the highest for a sell and the lowest for a buy, and the latest of several at that price. Once a check reached `targetPrice` this is the check furthest past it. Null until a check has an all-in price */
                            closestPriceCheck?: {
                                /** @description USD per whole unit of the target currency before the relayer and app fees; null when the order could not be quoted or a fee has no USD amount */
                                marketPrice?: string | null;
                                /** @description USD per whole unit of the target currency after all fees, which is what `targetPrice` is compared with; null when the order could not be quoted */
                                allInPrice?: string | null;
                                /**
                                 * @description Why the check did not start a fill: the all-in price is short of `targetPrice`, no route quotes the order, or the user's balance or Permit2 allowance is below the order's amount; null when the check found nothing that stops the fill, which the order then starts unless it closed meanwhile
                                 * @enum {string|null}
                                 */
                                reason?: "price_not_reached" | "no_route" | "insufficient_balance" | "insufficient_allowance" | null;
                                checkedAt?: string;
                            } | null;
                        };
                    };
                };
            };
            /** @description Default Response */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
            /** @description Default Response */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        message: string;
                        errorCode?: string;
                        /** @description Details of the error, when it has any */
                        errorData?: unknown;
                        /** @description The request the failed call ran under, when it had one */
                        requestId?: string;
                    };
                };
            };
        };
    };
}
