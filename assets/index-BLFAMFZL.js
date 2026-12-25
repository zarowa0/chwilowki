// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts).catch(() => {});
	}
})();
// node_modules/scheduler/cjs/scheduler.production.js
/**
* @license React
* scheduler.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_scheduler_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	function push(heap, node) {
		var index = heap.length;
		heap.push(node);
		a: for (; 0 < index;) {
			var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
			if (0 < compare(parent, node)) heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
			else break a;
		}
	}
	function peek(heap) {
		return 0 === heap.length ? null : heap[0];
	}
	function pop(heap) {
		if (0 === heap.length) return null;
		var first = heap[0], last = heap.pop();
		if (last !== first) {
			heap[0] = last;
			a: for (var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength;) {
				var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
				if (0 > compare(left, last)) rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
				else if (rightIndex < length && 0 > compare(right, last)) heap[index] = right, heap[rightIndex] = last, index = rightIndex;
				else break a;
			}
		}
		return first;
	}
	function compare(a, b) {
		var diff = a.sortIndex - b.sortIndex;
		return 0 !== diff ? diff : a.id - b.id;
	}
	exports.unstable_now = void 0;
	if ("object" === typeof performance && "function" === typeof performance.now) {
		var localPerformance = performance;
		exports.unstable_now = function() {
			return localPerformance.now();
		};
	} else {
		var localDate = Date, initialTime = localDate.now();
		exports.unstable_now = function() {
			return localDate.now() - initialTime;
		};
	}
	var taskQueue = [], timerQueue = [], taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = !1, isHostCallbackScheduled = !1, isHostTimeoutScheduled = !1, needsPaint = !1, localSetTimeout = "function" === typeof setTimeout ? setTimeout : null, localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null, localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null;
	function advanceTimers(currentTime) {
		for (var timer = peek(timerQueue); null !== timer;) {
			if (null === timer.callback) pop(timerQueue);
			else if (timer.startTime <= currentTime) pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
			else break;
			timer = peek(timerQueue);
		}
	}
	function handleTimeout(currentTime) {
		isHostTimeoutScheduled = !1;
		advanceTimers(currentTime);
		if (!isHostCallbackScheduled) if (null !== peek(taskQueue)) isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline());
		else {
			var firstTimer = peek(timerQueue);
			null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
		}
	}
	var isMessageLoopRunning = !1, taskTimeoutID = -1, frameInterval = 5, startTime = -1;
	function shouldYieldToHost() {
		return needsPaint ? !0 : exports.unstable_now() - startTime < frameInterval ? !1 : !0;
	}
	function performWorkUntilDeadline() {
		needsPaint = !1;
		if (isMessageLoopRunning) {
			var currentTime = exports.unstable_now();
			startTime = currentTime;
			var hasMoreWork = !0;
			try {
				a: {
					isHostCallbackScheduled = !1;
					isHostTimeoutScheduled && (isHostTimeoutScheduled = !1, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
					isPerformingWork = !0;
					var previousPriorityLevel = currentPriorityLevel;
					try {
						b: {
							advanceTimers(currentTime);
							for (currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost());) {
								var callback = currentTask.callback;
								if ("function" === typeof callback) {
									currentTask.callback = null;
									currentPriorityLevel = currentTask.priorityLevel;
									var continuationCallback = callback(currentTask.expirationTime <= currentTime);
									currentTime = exports.unstable_now();
									if ("function" === typeof continuationCallback) {
										currentTask.callback = continuationCallback;
										advanceTimers(currentTime);
										hasMoreWork = !0;
										break b;
									}
									currentTask === peek(taskQueue) && pop(taskQueue);
									advanceTimers(currentTime);
								} else pop(taskQueue);
								currentTask = peek(taskQueue);
							}
							if (null !== currentTask) hasMoreWork = !0;
							else {
								var firstTimer = peek(timerQueue);
								null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
								hasMoreWork = !1;
							}
						}
						break a;
					} finally {
						currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = !1;
					}
					hasMoreWork = void 0;
				}
			} finally {
				hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = !1;
			}
		}
	}
	var schedulePerformWorkUntilDeadline;
	if ("function" === typeof localSetImmediate) schedulePerformWorkUntilDeadline = function() {
		localSetImmediate(performWorkUntilDeadline);
	};
	else if ("undefined" !== typeof MessageChannel) {
		var channel = new MessageChannel(), port = channel.port2;
		channel.port1.onmessage = performWorkUntilDeadline;
		schedulePerformWorkUntilDeadline = function() {
			port.postMessage(null);
		};
	} else schedulePerformWorkUntilDeadline = function() {
		localSetTimeout(performWorkUntilDeadline, 0);
	};
	function requestHostTimeout(callback, ms) {
		taskTimeoutID = localSetTimeout(function() {
			callback(exports.unstable_now());
		}, ms);
	}
	exports.unstable_IdlePriority = 5;
	exports.unstable_ImmediatePriority = 1;
	exports.unstable_LowPriority = 4;
	exports.unstable_NormalPriority = 3;
	exports.unstable_Profiling = null;
	exports.unstable_UserBlockingPriority = 2;
	exports.unstable_cancelCallback = function(task) {
		task.callback = null;
	};
	exports.unstable_forceFrameRate = function(fps) {
		0 > fps || 125 < fps ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
	};
	exports.unstable_getCurrentPriorityLevel = function() {
		return currentPriorityLevel;
	};
	exports.unstable_next = function(eventHandler) {
		switch (currentPriorityLevel) {
			case 1:
			case 2:
			case 3:
				var priorityLevel = 3;
				break;
			default: priorityLevel = currentPriorityLevel;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_requestPaint = function() {
		needsPaint = !0;
	};
	exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
		switch (priorityLevel) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: priorityLevel = 3;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
		var currentTime = exports.unstable_now();
		"object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
		switch (priorityLevel) {
			case 1:
				var timeout = -1;
				break;
			case 2:
				timeout = 250;
				break;
			case 5:
				timeout = 0x3fffffff;
				break;
			case 4:
				timeout = 1e4;
				break;
			default: timeout = 5e3;
		}
		timeout = options + timeout;
		priorityLevel = {
			id: taskIdCounter++,
			callback,
			priorityLevel,
			startTime: options,
			expirationTime: timeout,
			sortIndex: -1
		};
		options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = !0, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline())));
		return priorityLevel;
	};
	exports.unstable_shouldYield = shouldYieldToHost;
	exports.unstable_wrapCallback = function(callback) {
		var parentPriorityLevel = currentPriorityLevel;
		return function() {
			var previousPriorityLevel = currentPriorityLevel;
			currentPriorityLevel = parentPriorityLevel;
			try {
				return callback.apply(this, arguments);
			} finally {
				currentPriorityLevel = previousPriorityLevel;
			}
		};
	};
}));
// node_modules/scheduler/index.js
var require_scheduler = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_scheduler_production();
}));
// node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, assign = Object.assign, emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	}, hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var thenable = (0, payload._result)();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.1";
}));
// node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
// node_modules/react-dom/cjs/react-dom.production.js
/**
* @license React
* react-dom.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function noop() {}
	var Internals = {
		d: {
			f: noop,
			r: function() {
				throw Error(formatProdErrorMessage(522));
			},
			D: noop,
			C: noop,
			L: noop,
			m: noop,
			X: noop,
			S: noop,
			M: noop
		},
		p: 0,
		findDOMNode: null
	}, REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable"), REACT_OPTIMISTIC_KEY = Symbol.for("react.optimistic_key");
	function createPortal$1(children, containerInfo, implementation) {
		var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
		return {
			$$typeof: REACT_PORTAL_TYPE,
			key: null == key ? null : key === REACT_OPTIMISTIC_KEY ? REACT_OPTIMISTIC_KEY : "" + key,
			children,
			containerInfo,
			implementation
		};
	}
	var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function getCrossOriginStringAs(as, input) {
		if ("font" === as) return "";
		if ("string" === typeof input) return "use-credentials" === input ? input : "";
	}
	exports.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
	exports.browser = function(reason) {
		return {
			$$typeof: REACT_RECOVERABLE_TYPE,
			_reason: reason
		};
	};
	exports.createPortal = function(children, container) {
		var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
		if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType) throw Error(formatProdErrorMessage(299));
		return createPortal$1(children, container, null, key);
	};
	exports.flushSync = function(fn) {
		var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
		try {
			if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
		} finally {
			ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
		}
	};
	exports.preconnect = function(href, options) {
		"string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
	};
	exports.prefetchDNS = function(href) {
		"string" === typeof href && Internals.d.D(href);
	};
	exports.preinit = function(href, options) {
		if ("string" === typeof href && options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
			"style" === as ? Internals.d.S(href, "string" === typeof options.precedence ? options.precedence : void 0, {
				crossOrigin,
				integrity,
				fetchPriority
			}) : "script" === as && Internals.d.X(href, {
				crossOrigin,
				integrity,
				fetchPriority,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0
			});
		}
	};
	exports.preinitModule = function(href, options) {
		if ("string" === typeof href) if ("object" === typeof options && null !== options) {
			if (null == options.as || "script" === options.as) {
				var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
				Internals.d.M(href, {
					crossOrigin,
					integrity: "string" === typeof options.integrity ? options.integrity : void 0,
					nonce: "string" === typeof options.nonce ? options.nonce : void 0,
					fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
				});
			}
		} else options ?? Internals.d.M(href);
	};
	exports.preload = function(href, options) {
		if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
			Internals.d.L(href, as, {
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				type: "string" === typeof options.type ? options.type : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
				referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
				imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
				imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
				media: "string" === typeof options.media ? options.media : void 0
			});
		}
	};
	exports.preloadModule = function(href, options) {
		if ("string" === typeof href) if (options) {
			var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
			Internals.d.m(href, {
				as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
			});
		} else Internals.d.m(href);
	};
	exports.requestFormReset = function(form) {
		Internals.d.r(form);
	};
	exports.unstable_batchedUpdates = function(fn, a) {
		return fn(a);
	};
	exports.useFormState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useFormState(action, initialState, permalink);
	};
	exports.useFormStatus = function() {
		return ReactSharedInternals.H.useHostTransitionStatus();
	};
	exports.version = "19.3.1";
}));
// node_modules/react-dom/index.js
var require_react_dom = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_production();
}));
// node_modules/react-dom/cjs/react-dom-client.production.js
/**
* @license React
* react-dom-client.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_client_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Scheduler = require_scheduler(), React = require_react(), ReactDOM = require_react_dom();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function isValidContainer(node) {
		return !(!node || 1 !== node.nodeType && 9 !== node.nodeType && 11 !== node.nodeType);
	}
	function getNearestMountedFiber(fiber) {
		for (var node = fiber, nextNode = node; nextNode && !nextNode.alternate;) node = nextNode, 0 !== (node.flags & 4098) && (fiber = node.return), nextNode = node.return;
		for (; node.return;) node = node.return;
		return 3 === node.tag ? fiber : null;
	}
	function getSuspenseInstanceFromFiber(fiber) {
		if (13 === fiber.tag) {
			var suspenseState = fiber.memoizedState;
			null === suspenseState && (fiber = fiber.alternate, null !== fiber && (suspenseState = fiber.memoizedState));
			if (null !== suspenseState) return suspenseState.dehydrated;
		}
		return null;
	}
	function getActivityInstanceFromFiber(fiber) {
		if (31 === fiber.tag) {
			var activityState = fiber.memoizedState;
			null === activityState && (fiber = fiber.alternate, null !== fiber && (activityState = fiber.memoizedState));
			if (null !== activityState) return activityState.dehydrated;
		}
		return null;
	}
	function assertIsMounted(fiber) {
		if (getNearestMountedFiber(fiber) !== fiber) throw Error(formatProdErrorMessage(188));
	}
	function findCurrentFiberUsingSlowPath(fiber) {
		var alternate = fiber.alternate;
		if (!alternate) {
			alternate = getNearestMountedFiber(fiber);
			if (null === alternate) throw Error(formatProdErrorMessage(188));
			return alternate !== fiber ? null : fiber;
		}
		for (var a = fiber, b = alternate;;) {
			var parentA = a.return;
			if (null === parentA) break;
			var parentB = parentA.alternate;
			if (null === parentB) {
				b = parentA.return;
				if (null !== b) {
					a = b;
					continue;
				}
				break;
			}
			if (parentA.child === parentB.child) {
				for (parentB = parentA.child; parentB;) {
					if (parentB === a) return assertIsMounted(parentA), fiber;
					if (parentB === b) return assertIsMounted(parentA), alternate;
					parentB = parentB.sibling;
				}
				throw Error(formatProdErrorMessage(188));
			}
			if (a.return !== b.return) a = parentA, b = parentB;
			else {
				for (var didFindChild = !1, child$0 = parentA.child; child$0;) {
					if (child$0 === a) {
						didFindChild = !0;
						a = parentA;
						b = parentB;
						break;
					}
					if (child$0 === b) {
						didFindChild = !0;
						b = parentA;
						a = parentB;
						break;
					}
					child$0 = child$0.sibling;
				}
				if (!didFindChild) {
					for (child$0 = parentB.child; child$0;) {
						if (child$0 === a) {
							didFindChild = !0;
							a = parentB;
							b = parentA;
							break;
						}
						if (child$0 === b) {
							didFindChild = !0;
							b = parentB;
							a = parentA;
							break;
						}
						child$0 = child$0.sibling;
					}
					if (!didFindChild) throw Error(formatProdErrorMessage(189));
				}
			}
			if (a.alternate !== b) throw Error(formatProdErrorMessage(190));
		}
		if (3 !== a.tag) throw Error(formatProdErrorMessage(188));
		return a.stateNode.current === a ? fiber : alternate;
	}
	function findCurrentHostFiberImpl(node) {
		var tag = node.tag;
		if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return node;
		for (node = node.child; null !== node;) {
			tag = findCurrentHostFiberImpl(node);
			if (null !== tag) return tag;
			node = node.sibling;
		}
		return null;
	}
	function traverseVisibleInstancesAndTextInstances(child, searchWithinHosts, fn, a, b, c) {
		for (; null !== child;) {
			if ((5 === child.tag || 27 === child.tag || 6 === child.tag) && fn(child, a, b, c) || (22 !== child.tag || null === child.memoizedState) && (searchWithinHosts || 5 !== child.tag && 27 !== child.tag) && traverseVisibleInstancesAndTextInstances(child.child, searchWithinHosts, fn, a, b, c)) return !0;
			child = child.sibling;
		}
		return !1;
	}
	function getFragmentParentInstanceOrContainerFiber(fiber) {
		for (fiber = fiber.return; null !== fiber;) {
			if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) return fiber;
			fiber = fiber.return;
		}
		return null;
	}
	function fiberIsPortaledIntoHost(fiber) {
		var foundPortalParent = !1;
		for (fiber = fiber.return; null !== fiber;) {
			4 === fiber.tag && (foundPortalParent = !0);
			if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) break;
			fiber = fiber.return;
		}
		return foundPortalParent;
	}
	function getFragmentInstanceOrTextInstanceSiblings(fiber) {
		var result = [null, null], parentHostFiber = getFragmentParentInstanceOrContainerFiber(fiber);
		if (null === parentHostFiber) return result;
		findFragmentInstanceOrTextInstanceSiblings(result, fiber, parentHostFiber.child, { foundSelf: !1 });
		return result;
	}
	function findFragmentInstanceOrTextInstanceSiblings(result, self, child, state) {
		for (; null !== child;) {
			if (child === self) state.foundSelf = !0;
			else if (5 === child.tag || 27 === child.tag || 6 === child.tag) {
				if (state.foundSelf) return result[1] = child, !0;
				result[0] = child;
			} else if ((22 !== child.tag || null === child.memoizedState) && findFragmentInstanceOrTextInstanceSiblings(result, self, child.child, state)) return !0;
			child = child.sibling;
		}
		return !1;
	}
	function getInstanceFromHostFiber(fiber) {
		switch (fiber.tag) {
			case 5:
			case 27:
			case 6: return fiber.stateNode;
			case 3: return fiber.stateNode.containerInfo;
			default: throw Error(formatProdErrorMessage(559));
		}
	}
	var searchTarget = null, searchBoundary = null;
	function isFiberPrecedingCheck(child, target, boundary) {
		return child === boundary ? !0 : child === target ? (searchTarget = child, !0) : !1;
	}
	function isFiberFollowingCheck(child, target, boundary) {
		return child === boundary ? (searchBoundary = child, !1) : child === target ? (null !== searchBoundary && (searchTarget = child), !0) : !1;
	}
	function getParentForFragmentAncestors(inst) {
		if (null === inst) return null;
		do
			inst = null === inst ? null : inst.return;
		while (inst && 5 !== inst.tag && 27 !== inst.tag && 3 !== inst.tag);
		return inst ? inst : null;
	}
	function getLowestCommonAncestor(instA, instB, getParent) {
		for (var depthA = 0, tempA = instA; tempA; tempA = getParent(tempA)) depthA++;
		tempA = 0;
		for (var tempB = instB; tempB; tempB = getParent(tempB)) tempA++;
		for (; 0 < depthA - tempA;) instA = getParent(instA), depthA--;
		for (; 0 < tempA - depthA;) instB = getParent(instB), tempA--;
		for (; depthA--;) {
			if (instA === instB || null !== instB && instA === instB.alternate) return instA;
			instA = getParent(instA);
			instB = getParent(instB);
		}
		return null;
	}
	var assign = Object.assign, REACT_LEGACY_ELEMENT_TYPE = Symbol.for("react.element"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_LEGACY_HIDDEN_TYPE = Symbol.for("react.legacy_hidden");
	var REACT_MEMO_CACHE_SENTINEL = Symbol.for("react.memo_cache_sentinel"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference");
	function getComponentNameFromType(type) {
		if (null == type) return null;
		if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
		if ("string" === typeof type) return type;
		switch (type) {
			case REACT_FRAGMENT_TYPE: return "Fragment";
			case REACT_PROFILER_TYPE: return "Profiler";
			case REACT_STRICT_MODE_TYPE: return "StrictMode";
			case REACT_SUSPENSE_TYPE: return "Suspense";
			case REACT_SUSPENSE_LIST_TYPE: return "SuspenseList";
			case REACT_ACTIVITY_TYPE: return "Activity";
			case REACT_VIEW_TRANSITION_TYPE: return "ViewTransition";
		}
		if ("object" === typeof type) switch (type.$$typeof) {
			case REACT_PORTAL_TYPE: return "Portal";
			case REACT_CONTEXT_TYPE: return type.displayName || "Context";
			case REACT_CONSUMER_TYPE: return (type._context.displayName || "Context") + ".Consumer";
			case REACT_FORWARD_REF_TYPE:
				var innerType = type.render;
				type = type.displayName;
				type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
				return type;
			case REACT_MEMO_TYPE: return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
			case REACT_LAZY_TYPE:
				innerType = type._payload;
				type = type._init;
				try {
					return getComponentNameFromType(type(innerType));
				} catch (x) {}
		}
		return null;
	}
	var isArrayImpl = Array.isArray, ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sharedNotPendingObject = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, valueStack = [], index = -1;
	function createCursor(defaultValue) {
		return { current: defaultValue };
	}
	function pop(cursor) {
		0 > index || (cursor.current = valueStack[index], valueStack[index] = null, index--);
	}
	function push(cursor, value) {
		index++;
		valueStack[index] = cursor.current;
		cursor.current = value;
	}
	var contextStackCursor = createCursor(null), contextFiberStackCursor = createCursor(null), rootInstanceStackCursor = createCursor(null), hostTransitionProviderCursor = createCursor(null);
	function pushHostContainer(fiber, nextRootInstance) {
		push(rootInstanceStackCursor, nextRootInstance);
		push(contextFiberStackCursor, fiber);
		push(contextStackCursor, null);
		switch (nextRootInstance.nodeType) {
			case 9:
			case 11:
				fiber = (fiber = nextRootInstance.documentElement) ? (fiber = fiber.namespaceURI) ? getOwnHostContext(fiber) : 0 : 0;
				break;
			default: if (fiber = nextRootInstance.tagName, nextRootInstance = nextRootInstance.namespaceURI) nextRootInstance = getOwnHostContext(nextRootInstance), fiber = getChildHostContextProd(nextRootInstance, fiber);
			else switch (fiber) {
				case "svg":
					fiber = 1;
					break;
				case "math":
					fiber = 2;
					break;
				default: fiber = 0;
			}
		}
		pop(contextStackCursor);
		push(contextStackCursor, fiber);
	}
	function popHostContainer() {
		pop(contextStackCursor);
		pop(contextFiberStackCursor);
		pop(rootInstanceStackCursor);
	}
	function pushHostContext(fiber) {
		var stateHook = fiber.memoizedState;
		null !== stateHook && (HostTransitionContext._currentValue = stateHook.memoizedState, push(hostTransitionProviderCursor, fiber));
		stateHook = contextStackCursor.current;
		var JSCompiler_inline_result = getChildHostContextProd(stateHook, fiber.type);
		stateHook !== JSCompiler_inline_result && (push(contextFiberStackCursor, fiber), push(contextStackCursor, JSCompiler_inline_result));
	}
	function popHostContext(fiber) {
		contextFiberStackCursor.current === fiber && (pop(contextStackCursor), pop(contextFiberStackCursor));
		hostTransitionProviderCursor.current === fiber && (pop(hostTransitionProviderCursor), HostTransitionContext._currentValue = sharedNotPendingObject);
	}
	var prefix, suffix;
	function describeBuiltInComponentFrame(name) {
		if (void 0 === prefix) try {
			throw Error();
		} catch (x) {
			var match = x.stack.trim().match(/\n( *(at )?)/);
			prefix = match && match[1] || "";
			suffix = -1 < x.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + prefix + name + suffix;
	}
	var reentry = !1;
	function describeNativeComponentFrame(fn, construct) {
		if (!fn || reentry) return "";
		reentry = !0;
		var previousPrepareStackTrace = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var RunInRootFrame = { DetermineComponentFrameRoot: function() {
				try {
					if (construct) {
						var Fake = function() {
							throw Error();
						};
						Object.defineProperty(Fake.prototype, "props", { set: function() {
							throw Error();
						} });
						if ("object" === typeof Reflect && Reflect.construct) {
							try {
								Reflect.construct(Fake, []);
							} catch (x) {
								var control = x;
							}
							Reflect.construct(fn, [], Fake);
						} else {
							try {
								Fake.call();
							} catch (x$1) {
								control = x$1;
							}
							Fake = !1;
							try {
								var prevProps = Object.getOwnPropertyDescriptor(fn.prototype, "props");
								Object.defineProperty(fn.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								});
								Fake = !0;
								new fn();
							} finally {
								Fake && (void 0 !== prevProps ? Object.defineProperty(fn.prototype, "props", prevProps) : delete fn.prototype.props);
							}
						}
					} else {
						try {
							throw Error();
						} catch (x$2) {
							control = x$2;
						}
						(Fake = fn()) && "function" === typeof Fake.catch && Fake.catch(function() {});
					}
				} catch (sample) {
					if (sample && control && "string" === typeof sample.stack) return [sample.stack, control.stack];
				}
				return [null, null];
			} };
			RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var namePropDescriptor = Object.getOwnPropertyDescriptor(RunInRootFrame.DetermineComponentFrameRoot, "name");
			namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(RunInRootFrame.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
			if (sampleStack && controlStack) {
				var sampleLines = sampleStack.split("\n"), controlLines = controlStack.split("\n");
				for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot");) RunInRootFrame++;
				for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes("DetermineComponentFrameRoot");) namePropDescriptor++;
				if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length) for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor];) namePropDescriptor--;
				for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--) if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
					if (1 !== RunInRootFrame || 1 !== namePropDescriptor) do
						if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
							var frame = "\n" + sampleLines[RunInRootFrame].replace(" at new ", " at ");
							fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
							return frame;
						}
					while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
					break;
				}
			}
		} finally {
			reentry = !1, Error.prepareStackTrace = previousPrepareStackTrace;
		}
		return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
	}
	function describeFiber(fiber, childFiber) {
		switch (fiber.tag) {
			case 26:
			case 27:
			case 5: return describeBuiltInComponentFrame(fiber.type);
			case 16: return describeBuiltInComponentFrame("Lazy");
			case 13: return fiber.child !== childFiber && null !== childFiber ? describeBuiltInComponentFrame("Suspense Fallback") : describeBuiltInComponentFrame("Suspense");
			case 19: return describeBuiltInComponentFrame("SuspenseList");
			case 0:
			case 15: return describeNativeComponentFrame(fiber.type, !1);
			case 11: return describeNativeComponentFrame(fiber.type.render, !1);
			case 1: return describeNativeComponentFrame(fiber.type, !0);
			case 31: return describeBuiltInComponentFrame("Activity");
			case 30: return describeBuiltInComponentFrame("ViewTransition");
			default: return "";
		}
	}
	function getStackByFiberInDevAndProd(workInProgress) {
		try {
			var info = "", previous = null;
			do
				info += describeFiber(workInProgress, previous), previous = workInProgress, workInProgress = workInProgress.return;
			while (workInProgress);
			return info;
		} catch (x) {
			return "\nError generating stack: " + x.message + "\n" + x.stack;
		}
	}
	var hasOwnProperty = Object.prototype.hasOwnProperty, scheduleCallback$3 = Scheduler.unstable_scheduleCallback, cancelCallback$1 = Scheduler.unstable_cancelCallback, shouldYield = Scheduler.unstable_shouldYield, requestPaint = Scheduler.unstable_requestPaint, now = Scheduler.unstable_now, getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel, ImmediatePriority = Scheduler.unstable_ImmediatePriority, UserBlockingPriority = Scheduler.unstable_UserBlockingPriority, NormalPriority$1 = Scheduler.unstable_NormalPriority, LowPriority = Scheduler.unstable_LowPriority, IdlePriority = Scheduler.unstable_IdlePriority, log$1 = Scheduler.log, unstable_setDisableYieldValue = Scheduler.unstable_setDisableYieldValue, rendererID = null, injectedHook = null;
	function setIsStrictModeForDevtools(newIsStrictMode) {
		"function" === typeof log$1 && unstable_setDisableYieldValue(newIsStrictMode);
		if (injectedHook && "function" === typeof injectedHook.setStrictMode) try {
			injectedHook.setStrictMode(rendererID, newIsStrictMode);
		} catch (err) {}
	}
	var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback, log = Math.log, LN2 = Math.LN2;
	function clz32Fallback(x) {
		x >>>= 0;
		return 0 === x ? 32 : 31 - (log(x) / LN2 | 0) | 0;
	}
	var nextTransitionUpdateLane = 256, nextTransitionDeferredLane = 262144, nextRetryLane = 4194304;
	function getHighestPriorityLanes(lanes) {
		var pendingSyncLanes = lanes & 42;
		if (0 !== pendingSyncLanes) return pendingSyncLanes;
		switch (lanes & -lanes) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return lanes & -lanes;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return lanes & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return lanes & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return lanes;
		}
	}
	function getNextLanes(root, wipLanes, rootHasPendingCommit) {
		var pendingLanes = root.pendingLanes;
		if (0 === pendingLanes) return 0;
		var nextLanes = 0, suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes;
		root = root.warmLanes;
		var nonIdlePendingLanes = pendingLanes & 0x7ffffff;
		0 !== nonIdlePendingLanes ? (pendingLanes = nonIdlePendingLanes & ~suspendedLanes, 0 !== pendingLanes ? nextLanes = getHighestPriorityLanes(pendingLanes) : (pingedLanes &= nonIdlePendingLanes, 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = nonIdlePendingLanes & ~root, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))))) : (nonIdlePendingLanes = pendingLanes & ~suspendedLanes, 0 !== nonIdlePendingLanes ? nextLanes = getHighestPriorityLanes(nonIdlePendingLanes) : 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = pendingLanes & ~root, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))));
		return 0 === nextLanes ? 0 : 0 !== wipLanes && wipLanes !== nextLanes && 0 === (wipLanes & suspendedLanes) && (suspendedLanes = nextLanes & -nextLanes, rootHasPendingCommit = wipLanes & -wipLanes, suspendedLanes >= rootHasPendingCommit || 32 === suspendedLanes && 0 !== (rootHasPendingCommit & 4194048)) ? wipLanes : nextLanes;
	}
	function checkIfRootIsPrerendering(root, renderLanes) {
		return 0 === (root.pendingLanes & ~(root.suspendedLanes & ~root.pingedLanes) & renderLanes);
	}
	function getEntangledLanes(root, renderLanes) {
		0 !== (renderLanes & 8) && (renderLanes |= renderLanes & 32);
		var allEntangledLanes = root.entangledLanes;
		if (0 !== allEntangledLanes) for (root = root.entanglements, allEntangledLanes &= renderLanes; 0 < allEntangledLanes;) {
			var index$4 = 31 - clz32(allEntangledLanes), lane = 1 << index$4;
			renderLanes |= root[index$4];
			allEntangledLanes &= ~lane;
		}
		return renderLanes;
	}
	function computeExpirationTime(lane, currentTime) {
		switch (lane) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return currentTime + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return currentTime + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 0x8000000:
			case 268435456:
			case 536870912:
			case 0x40000000: return -1;
			default: return -1;
		}
	}
	function claimNextRetryLane() {
		var lane = nextRetryLane;
		nextRetryLane <<= 1;
		0 === (nextRetryLane & 62914560) && (nextRetryLane = 4194304);
		return lane;
	}
	function createLaneMap(initial) {
		for (var laneMap = [], i = 0; 31 > i; i++) laneMap.push(initial);
		return laneMap;
	}
	function markRootUpdated$1(root, updateLane) {
		root.pendingLanes |= updateLane;
		268435456 !== updateLane && (root.suspendedLanes = 0, root.pingedLanes = 0, root.warmLanes = 0);
	}
	function markRootFinished(root, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
		var previouslyPendingLanes = root.pendingLanes;
		root.pendingLanes = remainingLanes;
		root.suspendedLanes = 0;
		root.pingedLanes = 0;
		root.warmLanes = 0;
		root.expiredLanes &= remainingLanes;
		root.entangledLanes &= remainingLanes;
		root.errorRecoveryDisabledLanes &= remainingLanes;
		root.shellSuspendCounter = 0;
		var entanglements = root.entanglements, expirationTimes = root.expirationTimes, hiddenUpdates = root.hiddenUpdates;
		for (remainingLanes = previouslyPendingLanes & ~remainingLanes; 0 < remainingLanes;) {
			var index$7 = 31 - clz32(remainingLanes), lane = 1 << index$7;
			entanglements[index$7] = 0;
			expirationTimes[index$7] = -1;
			var hiddenUpdatesForLane = hiddenUpdates[index$7];
			if (null !== hiddenUpdatesForLane) for (hiddenUpdates[index$7] = null, index$7 = 0; index$7 < hiddenUpdatesForLane.length; index$7++) {
				var update = hiddenUpdatesForLane[index$7];
				null !== update && (update.lane &= -536870913);
			}
			remainingLanes &= ~lane;
		}
		0 !== spawnedLane && markSpawnedDeferredLane(root, spawnedLane, 0);
		0 !== suspendedRetryLanes && 0 === updatedLanes && 0 !== root.tag && (root.suspendedLanes |= suspendedRetryLanes & ~(previouslyPendingLanes & ~finishedLanes));
	}
	function markSpawnedDeferredLane(root, spawnedLane, entangledLanes) {
		root.pendingLanes |= spawnedLane;
		root.suspendedLanes &= ~spawnedLane;
		var spawnedLaneIndex = 31 - clz32(spawnedLane);
		root.entangledLanes |= spawnedLane;
		root.entanglements[spawnedLaneIndex] = root.entanglements[spawnedLaneIndex] | 0x40000000 | entangledLanes & 261930;
	}
	function markRootEntangled(root, entangledLanes) {
		var rootEntangledLanes = root.entangledLanes |= entangledLanes;
		for (root = root.entanglements; rootEntangledLanes;) {
			var index$8 = 31 - clz32(rootEntangledLanes), lane = 1 << index$8;
			lane & entangledLanes | root[index$8] & entangledLanes && (root[index$8] |= entangledLanes);
			rootEntangledLanes &= ~lane;
		}
	}
	function getBumpedLaneForHydration(root, renderLanes) {
		var renderLane = renderLanes & -renderLanes;
		renderLane = 0 !== (renderLane & 42) ? 1 : getBumpedLaneForHydrationByLane(renderLane);
		return 0 !== (renderLane & (root.suspendedLanes | renderLanes)) ? 0 : renderLane;
	}
	function getBumpedLaneForHydrationByLane(lane) {
		switch (lane) {
			case 2:
				lane = 1;
				break;
			case 8:
				lane = 4;
				break;
			case 32:
				lane = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				lane = 128;
				break;
			case 268435456:
				lane = 0x8000000;
				break;
			default: lane = 0;
		}
		return lane;
	}
	function lanesToEventPriority(lanes) {
		lanes &= -lanes;
		return 2 < lanes ? 8 < lanes ? 0 !== (lanes & 0x7ffffff) ? 32 : 268435456 : 8 : 2;
	}
	function resolveUpdatePriority() {
		var updatePriority = ReactDOMSharedInternals.p;
		if (0 !== updatePriority) return updatePriority;
		updatePriority = window.event;
		return void 0 === updatePriority ? 32 : getEventPriority(updatePriority.type);
	}
	function runWithPriority(priority, fn) {
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			return ReactDOMSharedInternals.p = priority, fn();
		} finally {
			ReactDOMSharedInternals.p = previousPriority;
		}
	}
	var randomKey = Math.random().toString(36).slice(2), internalInstanceKey = "__reactFiber$" + randomKey, internalPropsKey = "__reactProps$" + randomKey, internalContainerInstanceKey = "__reactContainer$" + randomKey, internalEventHandlersKey = "__reactEvents$" + randomKey, internalEventHandlerListenersKey = "__reactListeners$" + randomKey, internalEventHandlesSetKey = "__reactHandles$" + randomKey, internalRootNodeResourcesKey = "__reactResources$" + randomKey, internalHoistableMarker = "__reactMarker$" + randomKey, internalLoadPendingKey = "__reactLoad$" + randomKey;
	function detachDeletedInstance(node) {
		delete node[internalInstanceKey];
		delete node[internalPropsKey];
		delete node[internalEventHandlerListenersKey];
		delete node[internalEventHandlesSetKey];
	}
	function getClosestInstanceFromNode(targetNode) {
		var targetInst;
		if (targetInst = targetNode[internalInstanceKey]) return targetInst;
		for (var parentNode = targetNode.parentNode; parentNode;) {
			if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey]) {
				parentNode = targetInst.alternate;
				if (null !== targetInst.child || null !== parentNode && null !== parentNode.child) for (targetNode = getParentHydrationBoundary(targetNode); null !== targetNode;) {
					if (parentNode = targetNode[internalInstanceKey]) return parentNode;
					targetNode = getParentHydrationBoundary(targetNode);
				}
				return targetInst;
			}
			targetNode = parentNode;
			parentNode = targetNode.parentNode;
		}
		return null;
	}
	function getInstanceFromNode(node) {
		if (node = node[internalInstanceKey] || node[internalContainerInstanceKey]) {
			var tag = node.tag;
			if (5 === tag || 6 === tag || 13 === tag || 31 === tag || 26 === tag || 27 === tag || 3 === tag) return node;
		}
		return null;
	}
	function getNodeFromInstance(inst) {
		var tag = inst.tag;
		if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return inst.stateNode;
		throw Error(formatProdErrorMessage(33));
	}
	function getResourcesFromRoot(root) {
		var resources = root[internalRootNodeResourcesKey];
		resources || (resources = root[internalRootNodeResourcesKey] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		});
		return resources;
	}
	function markNodeAsHoistable(node) {
		node[internalHoistableMarker] = !0;
	}
	function clearPendingLoadOnNode(node) {
		node[internalLoadPendingKey] = void 0;
	}
	var allNativeEvents = /* @__PURE__ */ new Set(), registrationNameDependencies = {};
	function registerTwoPhaseEvent(registrationName, dependencies) {
		registerDirectEvent(registrationName, dependencies);
		registerDirectEvent(registrationName + "Capture", dependencies);
	}
	function registerDirectEvent(registrationName, dependencies) {
		registrationNameDependencies[registrationName] = dependencies;
		for (registrationName = 0; registrationName < dependencies.length; registrationName++) allNativeEvents.add(dependencies[registrationName]);
	}
	var VALID_ATTRIBUTE_NAME_REGEX = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), illegalAttributeNameCache = {}, validatedAttributeNameCache = {};
	function isAttributeNameSafe(attributeName) {
		if (hasOwnProperty.call(validatedAttributeNameCache, attributeName)) return !0;
		if (hasOwnProperty.call(illegalAttributeNameCache, attributeName)) return !1;
		if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName)) return validatedAttributeNameCache[attributeName] = !0;
		illegalAttributeNameCache[attributeName] = !0;
		return !1;
	}
	var viewTransitionMutationContext = !1;
	function pushMutationContext() {
		var prev = viewTransitionMutationContext;
		viewTransitionMutationContext = !1;
		return prev;
	}
	function setValueForAttribute(node, name, value) {
		if (isAttributeNameSafe(name)) if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
					node.removeAttribute(name);
					return;
				case "boolean":
					var prefix$10 = name.toLowerCase().slice(0, 5);
					if ("data-" !== prefix$10 && "aria-" !== prefix$10) {
						node.removeAttribute(name);
						return;
					}
			}
			node.setAttribute(name, value);
		}
	}
	function setValueForKnownAttribute(node, name, value) {
		if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					node.removeAttribute(name);
					return;
			}
			node.setAttribute(name, value);
		}
	}
	function setValueForNamespacedAttribute(node, namespace, name, value) {
		if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					node.removeAttribute(name);
					return;
			}
			node.setAttributeNS(namespace, name, value);
		}
	}
	function getToStringValue(value) {
		switch (typeof value) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return value;
			case "object": return value;
			default: return "";
		}
	}
	function isCheckable(elem) {
		var type = elem.type;
		return (elem = elem.nodeName) && "input" === elem.toLowerCase() && ("checkbox" === type || "radio" === type);
	}
	function trackValueOnNode(node, valueField, currentValue) {
		var descriptor = Object.getOwnPropertyDescriptor(node.constructor.prototype, valueField);
		if (!node.hasOwnProperty(valueField) && "undefined" !== typeof descriptor && "function" === typeof descriptor.get && "function" === typeof descriptor.set) {
			var get = descriptor.get, set = descriptor.set;
			Object.defineProperty(node, valueField, {
				configurable: !0,
				get: function() {
					return get.call(this);
				},
				set: function(value) {
					currentValue = "" + value;
					set.call(this, value);
				}
			});
			Object.defineProperty(node, valueField, { enumerable: descriptor.enumerable });
			return {
				getValue: function() {
					return currentValue;
				},
				setValue: function(value) {
					currentValue = "" + value;
				},
				stopTracking: function() {
					node._valueTracker = null;
					delete node[valueField];
				}
			};
		}
	}
	function track(node) {
		if (!node._valueTracker) {
			var valueField = isCheckable(node) ? "checked" : "value";
			node._valueTracker = trackValueOnNode(node, valueField, "" + node[valueField]);
		}
	}
	function updateValueIfChanged(node) {
		if (!node) return !1;
		var tracker = node._valueTracker;
		if (!tracker) return !0;
		var lastValue = tracker.getValue();
		var value = "";
		node && (value = isCheckable(node) ? node.checked ? "true" : "false" : node.value);
		node = value;
		return node !== lastValue ? (tracker.setValue(node), !0) : !1;
	}
	var escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n"\\]/g;
	function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
		return value.replace(escapeSelectorAttributeValueInsideDoubleQuotesRegex, function(ch) {
			return "\\" + ch.charCodeAt(0).toString(16) + " ";
		});
	}
	function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
		element.name = "";
		null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type ? element.type = type : element.removeAttribute("type");
		if (null != value) if ("number" === type) {
			if (0 === value && "" === element.value || element.value != value) element.value = "" + getToStringValue(value);
		} else element.value !== "" + getToStringValue(value) && (element.value = "" + getToStringValue(value));
		else "submit" !== type && "reset" !== type || element.removeAttribute("value");
		null != value ? "number" === type && element.value == value ? setDefaultValue(element, getToStringValue(element.value)) : setDefaultValue(element, getToStringValue(value)) : null != defaultValue ? setDefaultValue(element, getToStringValue(defaultValue)) : null != lastDefaultValue && element.removeAttribute("value");
		null == checked && null != defaultChecked && (element.defaultChecked = !!defaultChecked);
		null != checked && (element.checked = checked && "function" !== typeof checked && "symbol" !== typeof checked);
		null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name ? element.name = "" + getToStringValue(name) : element.removeAttribute("name");
	}
	function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating) {
		null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type && (element.type = type);
		if (null != value || null != defaultValue) {
			if (!("submit" !== type && "reset" !== type || void 0 !== value && null !== value)) {
				track(element);
				return;
			}
			defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
			value = null != value ? "" + getToStringValue(value) : defaultValue;
			isHydrating || value === element.value || (element.value = value);
			element.defaultValue = value;
		}
		checked = null != checked ? checked : defaultChecked;
		checked = "function" !== typeof checked && "symbol" !== typeof checked && !!checked;
		element.checked = isHydrating ? element.checked : !!checked;
		element.defaultChecked = !!checked;
		null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name && (element.name = name);
		track(element);
	}
	function setDefaultValue(node, value) {
		node.defaultValue !== "" + value && (node.defaultValue = "" + value);
	}
	function updateOptions(node, multiple, propValue, setDefaultSelected) {
		node = node.options;
		if (multiple) {
			multiple = {};
			for (var i = 0; i < propValue.length; i++) multiple["$" + propValue[i]] = !0;
			for (propValue = 0; propValue < node.length; propValue++) i = multiple.hasOwnProperty("$" + node[propValue].value), node[propValue].selected !== i && (node[propValue].selected = i), i && setDefaultSelected && (node[propValue].defaultSelected = !0);
		} else {
			propValue = "" + getToStringValue(propValue);
			multiple = null;
			for (i = 0; i < node.length; i++) {
				if (node[i].value === propValue) {
					node[i].selected = !0;
					setDefaultSelected && (node[i].defaultSelected = !0);
					return;
				}
				null !== multiple || node[i].disabled || (multiple = node[i]);
			}
			null !== multiple && (multiple.selected = !0);
		}
	}
	function updateTextarea(element, value, defaultValue) {
		if (null != value && (value = "" + getToStringValue(value), value !== element.value && (element.value = value), null == defaultValue)) {
			element.defaultValue !== value && (element.defaultValue = value);
			return;
		}
		element.defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
	}
	function initTextarea(element, value, defaultValue, children) {
		if (null == value) {
			if (null != children) {
				if (null != defaultValue) throw Error(formatProdErrorMessage(92));
				if (isArrayImpl(children)) {
					if (1 < children.length) throw Error(formatProdErrorMessage(93));
					children = children[0];
				}
				defaultValue = children;
			}
			defaultValue ??= "";
			value = defaultValue;
		}
		defaultValue = getToStringValue(value);
		element.defaultValue = defaultValue;
		children = element.textContent;
		children === defaultValue && "" !== children && null !== children && (element.value = children);
		track(element);
	}
	function setTextContent(node, text) {
		if (text) {
			var firstChild = node.firstChild;
			if (firstChild && firstChild === node.lastChild && 3 === firstChild.nodeType) {
				firstChild.nodeValue = text;
				return;
			}
		}
		node.textContent = text;
	}
	var unitlessNumbers = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function setValueForStyle(style, styleName, value) {
		var isCustomProperty = 0 === styleName.indexOf("--");
		null == value || "boolean" === typeof value || "" === value ? isCustomProperty ? style.setProperty(styleName, "") : "float" === styleName ? style.cssFloat = "" : style[styleName] = "" : isCustomProperty ? style.setProperty(styleName, value) : "number" !== typeof value || 0 === value || unitlessNumbers.has(styleName) ? "float" === styleName ? style.cssFloat = value : style[styleName] = ("" + value).trim() : style[styleName] = value + "px";
	}
	function setValueForStyles(node, styles, prevStyles) {
		if (null != styles && "object" !== typeof styles) throw Error(formatProdErrorMessage(62));
		node = node.style;
		if (null != prevStyles) {
			for (var styleName in prevStyles) !prevStyles.hasOwnProperty(styleName) || null != styles && styles.hasOwnProperty(styleName) || (0 === styleName.indexOf("--") ? node.setProperty(styleName, "") : "float" === styleName ? node.cssFloat = "" : node[styleName] = "", viewTransitionMutationContext = !0);
			for (var styleName$16 in styles) styleName = styles[styleName$16], styles.hasOwnProperty(styleName$16) && prevStyles[styleName$16] !== styleName && (setValueForStyle(node, styleName$16, styleName), viewTransitionMutationContext = !0);
		} else for (var styleName$17 in styles) styles.hasOwnProperty(styleName$17) && setValueForStyle(node, styleName$17, styles[styleName$17]);
	}
	function isCustomElement(tagName) {
		if (-1 === tagName.indexOf("-")) return !1;
		switch (tagName) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var aliases = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function sanitizeURL(url) {
		return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
	}
	function noop$1() {}
	var currentReplayingEvent = null;
	function getEventTarget(nativeEvent) {
		nativeEvent = nativeEvent.target || nativeEvent.srcElement || window;
		nativeEvent.correspondingUseElement && (nativeEvent = nativeEvent.correspondingUseElement);
		return 3 === nativeEvent.nodeType ? nativeEvent.parentNode : nativeEvent;
	}
	var restoreTarget = null, restoreQueue = null;
	function restoreStateOfTarget(target) {
		var internalInstance = getInstanceFromNode(target);
		if (internalInstance && (target = internalInstance.stateNode)) {
			var props = target[internalPropsKey] || null;
			a: switch (target = internalInstance.stateNode, internalInstance.type) {
				case "input":
					updateInput(target, props.value, props.defaultValue, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name);
					internalInstance = props.name;
					if ("radio" === props.type && null != internalInstance) {
						for (props = target; props.parentNode;) props = props.parentNode;
						props = props.querySelectorAll("input[name=\"" + escapeSelectorAttributeValueInsideDoubleQuotes("" + internalInstance) + "\"][type=\"radio\"]");
						for (internalInstance = 0; internalInstance < props.length; internalInstance++) {
							var otherNode = props[internalInstance];
							if (otherNode !== target && otherNode.form === target.form) {
								var otherProps = otherNode[internalPropsKey] || null;
								if (!otherProps) throw Error(formatProdErrorMessage(90));
								updateInput(otherNode, otherProps.value, otherProps.defaultValue, otherProps.defaultValue, otherProps.checked, otherProps.defaultChecked, otherProps.type, otherProps.name);
							}
						}
						for (internalInstance = 0; internalInstance < props.length; internalInstance++) otherNode = props[internalInstance], otherNode.form === target.form && updateValueIfChanged(otherNode);
					}
					break a;
				case "textarea":
					updateTextarea(target, props.value, props.defaultValue);
					break a;
				case "select": internalInstance = props.value, null != internalInstance && updateOptions(target, !!props.multiple, internalInstance, !1);
			}
		}
	}
	var isInsideEventHandler = !1;
	function batchedUpdates$1(fn, a, b) {
		if (isInsideEventHandler) return fn(a, b);
		isInsideEventHandler = !0;
		try {
			return fn(a);
		} finally {
			if (isInsideEventHandler = !1, null !== restoreTarget || null !== restoreQueue) {
				if (flushSyncWork$1(), restoreTarget && (a = restoreTarget, fn = restoreQueue, restoreQueue = restoreTarget = null, restoreStateOfTarget(a), fn)) for (a = 0; a < fn.length; a++) restoreStateOfTarget(fn[a]);
			}
		}
	}
	function getListener(inst, registrationName) {
		var stateNode = inst.stateNode;
		if (null === stateNode) return null;
		var props = stateNode[internalPropsKey] || null;
		if (null === props) return null;
		stateNode = props[registrationName];
		a: switch (registrationName) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(props = !props.disabled) || (inst = inst.type, props = !("button" === inst || "input" === inst || "select" === inst || "textarea" === inst));
				inst = !props;
				break a;
			default: inst = !1;
		}
		if (inst) return null;
		if (stateNode && "function" !== typeof stateNode) throw Error(formatProdErrorMessage(231, registrationName, typeof stateNode));
		return stateNode;
	}
	var canUseDOM = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), passiveBrowserEventsSupported = !1;
	if (canUseDOM) try {
		var options = {};
		Object.defineProperty(options, "passive", { get: function() {
			passiveBrowserEventsSupported = !0;
		} });
		window.addEventListener("test", options, options);
		window.removeEventListener("test", options, options);
	} catch (e) {
		passiveBrowserEventsSupported = !1;
	}
	var root = null, startText = null, fallbackText = null;
	function getData() {
		if (fallbackText) return fallbackText;
		var start, startValue = startText, startLength = startValue.length, end, endValue = "value" in root ? root.value : root.textContent, endLength = endValue.length;
		for (start = 0; start < startLength && startValue[start] === endValue[start]; start++);
		var minEnd = startLength - start;
		for (end = 1; end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++);
		return fallbackText = endValue.slice(start, 1 < end ? 1 - end : void 0);
	}
	function getEventCharCode(nativeEvent) {
		var keyCode = nativeEvent.keyCode;
		"charCode" in nativeEvent ? (nativeEvent = nativeEvent.charCode, 0 === nativeEvent && 13 === keyCode && (nativeEvent = 13)) : nativeEvent = keyCode;
		10 === nativeEvent && (nativeEvent = 13);
		return 32 <= nativeEvent || 13 === nativeEvent ? nativeEvent : 0;
	}
	function functionThatReturnsTrue() {
		return !0;
	}
	function functionThatReturnsFalse() {
		return !1;
	}
	function createSyntheticEvent(Interface) {
		function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
			this._reactName = reactName;
			this._targetInst = targetInst;
			this.type = reactEventType;
			this.nativeEvent = nativeEvent;
			this.target = nativeEventTarget;
			this.currentTarget = null;
			for (var propName in Interface) Interface.hasOwnProperty(propName) && (reactName = Interface[propName], this[propName] = reactName ? reactName(nativeEvent) : nativeEvent[propName]);
			this.isDefaultPrevented = (null != nativeEvent.defaultPrevented ? nativeEvent.defaultPrevented : !1 === nativeEvent.returnValue) ? functionThatReturnsTrue : functionThatReturnsFalse;
			this.isPropagationStopped = functionThatReturnsFalse;
			return this;
		}
		assign(SyntheticBaseEvent.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var event = this.nativeEvent;
				event && (event.preventDefault ? event.preventDefault() : "unknown" !== typeof event.returnValue && (event.returnValue = !1), this.isDefaultPrevented = functionThatReturnsTrue);
			},
			stopPropagation: function() {
				var event = this.nativeEvent;
				event && (event.stopPropagation ? event.stopPropagation() : "unknown" !== typeof event.cancelBubble && (event.cancelBubble = !0), this.isPropagationStopped = functionThatReturnsTrue);
			},
			persist: function() {},
			isPersistent: functionThatReturnsTrue
		});
		return SyntheticBaseEvent;
	}
	var EventInterface = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(event) {
			return event.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, SyntheticEvent = createSyntheticEvent(EventInterface), UIEventInterface = assign({}, EventInterface, {
		view: 0,
		detail: 0
	}), SyntheticUIEvent = createSyntheticEvent(UIEventInterface), lastMovementX, lastMovementY, lastMouseEvent, MouseEventInterface = assign({}, UIEventInterface, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: getEventModifierState,
		button: 0,
		buttons: 0,
		relatedTarget: function(event) {
			return void 0 === event.relatedTarget ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
		},
		movementX: function(event) {
			if ("movementX" in event) return event.movementX;
			event !== lastMouseEvent && (lastMouseEvent && "mousemove" === event.type ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : lastMovementY = lastMovementX = 0, lastMouseEvent = event);
			return lastMovementX;
		},
		movementY: function(event) {
			return "movementY" in event ? event.movementY : lastMovementY;
		}
	}), SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface), SyntheticDragEvent = createSyntheticEvent(assign({}, MouseEventInterface, { dataTransfer: 0 })), SyntheticFocusEvent = createSyntheticEvent(assign({}, UIEventInterface, { relatedTarget: 0 })), SyntheticAnimationEvent = createSyntheticEvent(assign({}, EventInterface, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), SyntheticClipboardEvent = createSyntheticEvent(assign({}, EventInterface, { clipboardData: function(event) {
		return "clipboardData" in event ? event.clipboardData : window.clipboardData;
	} })), SyntheticCompositionEvent = createSyntheticEvent(assign({}, EventInterface, { data: 0 })), normalizeKey = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, translateToKey = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, modifierKeyToProp = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function modifierStateGetter(keyArg) {
		var nativeEvent = this.nativeEvent;
		return nativeEvent.getModifierState ? nativeEvent.getModifierState(keyArg) : (keyArg = modifierKeyToProp[keyArg]) ? !!nativeEvent[keyArg] : !1;
	}
	function getEventModifierState() {
		return modifierStateGetter;
	}
	var SyntheticKeyboardEvent = createSyntheticEvent(assign({}, UIEventInterface, {
		key: function(nativeEvent) {
			if (nativeEvent.key) {
				var key = normalizeKey[nativeEvent.key] || nativeEvent.key;
				if ("Unidentified" !== key) return key;
			}
			return "keypress" === nativeEvent.type ? (nativeEvent = getEventCharCode(nativeEvent), 13 === nativeEvent ? "Enter" : String.fromCharCode(nativeEvent)) : "keydown" === nativeEvent.type || "keyup" === nativeEvent.type ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: getEventModifierState,
		charCode: function(event) {
			return "keypress" === event.type ? getEventCharCode(event) : 0;
		},
		keyCode: function(event) {
			return "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
		},
		which: function(event) {
			return "keypress" === event.type ? getEventCharCode(event) : "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
		}
	})), SyntheticPointerEvent = createSyntheticEvent(assign({}, MouseEventInterface, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), SyntheticSubmitEvent = createSyntheticEvent(assign({}, EventInterface, { submitter: 0 })), SyntheticTouchEvent = createSyntheticEvent(assign({}, UIEventInterface, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: getEventModifierState
	})), SyntheticTransitionEvent = createSyntheticEvent(assign({}, EventInterface, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), SyntheticWheelEvent = createSyntheticEvent(assign({}, MouseEventInterface, {
		deltaX: function(event) {
			return "deltaX" in event ? event.deltaX : "wheelDeltaX" in event ? -event.wheelDeltaX : 0;
		},
		deltaY: function(event) {
			return "deltaY" in event ? event.deltaY : "wheelDeltaY" in event ? -event.wheelDeltaY : "wheelDelta" in event ? -event.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), SyntheticToggleEvent = createSyntheticEvent(assign({}, EventInterface, {
		newState: 0,
		oldState: 0,
		source: 0
	})), END_KEYCODES = [
		9,
		13,
		27,
		32
	], canUseCompositionEvent = canUseDOM && "CompositionEvent" in window, documentMode = null;
	canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
	var canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode, useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && 8 < documentMode && 11 >= documentMode), SPACEBAR_CHAR = String.fromCharCode(32), hasSpaceKeypress = !1;
	function isFallbackCompositionEnd(domEventName, nativeEvent) {
		switch (domEventName) {
			case "keyup": return -1 !== END_KEYCODES.indexOf(nativeEvent.keyCode);
			case "keydown": return 229 !== nativeEvent.keyCode;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function getDataFromCustomEvent(nativeEvent) {
		nativeEvent = nativeEvent.detail;
		return "object" === typeof nativeEvent && "data" in nativeEvent ? nativeEvent.data : null;
	}
	var isComposing = !1;
	function getNativeBeforeInputChars(domEventName, nativeEvent) {
		switch (domEventName) {
			case "compositionend": return getDataFromCustomEvent(nativeEvent);
			case "keypress":
				if (32 !== nativeEvent.which) return null;
				hasSpaceKeypress = !0;
				return SPACEBAR_CHAR;
			case "textInput": return domEventName = nativeEvent.data, domEventName === SPACEBAR_CHAR && hasSpaceKeypress ? null : domEventName;
			default: return null;
		}
	}
	function getFallbackBeforeInputChars(domEventName, nativeEvent) {
		if (isComposing) return "compositionend" === domEventName || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent) ? (domEventName = getData(), fallbackText = startText = root = null, isComposing = !1, domEventName) : null;
		switch (domEventName) {
			case "paste": return null;
			case "keypress":
				if (!(nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) || nativeEvent.ctrlKey && nativeEvent.altKey) {
					if (nativeEvent.char && 1 < nativeEvent.char.length) return nativeEvent.char;
					if (nativeEvent.which) return String.fromCharCode(nativeEvent.which);
				}
				return null;
			case "compositionend": return useFallbackCompositionData && "ko" !== nativeEvent.locale ? null : nativeEvent.data;
			default: return null;
		}
	}
	var supportedInputTypes = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function isTextInputElement(elem) {
		var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
		return "input" === nodeName ? !!supportedInputTypes[elem.type] : "textarea" === nodeName ? !0 : !1;
	}
	function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target) {
		restoreTarget ? restoreQueue ? restoreQueue.push(target) : restoreQueue = [target] : restoreTarget = target;
		inst = accumulateTwoPhaseListeners(inst, "onChange");
		0 < inst.length && (nativeEvent = new SyntheticEvent("onChange", "change", null, nativeEvent, target), dispatchQueue.push({
			event: nativeEvent,
			listeners: inst
		}));
	}
	var activeElement$1 = null, activeElementInst$1 = null;
	function runEventInBatch(dispatchQueue) {
		processDispatchQueue(dispatchQueue, 0);
	}
	function getInstIfValueChanged(targetInst) {
		if (updateValueIfChanged(getNodeFromInstance(targetInst))) return targetInst;
	}
	function getTargetInstForChangeEvent(domEventName, targetInst) {
		if ("change" === domEventName) return targetInst;
	}
	var isInputEventSupported = !1;
	if (canUseDOM) {
		var JSCompiler_inline_result$jscomp$318;
		if (canUseDOM) {
			var isSupported$jscomp$inline_474 = "oninput" in document;
			if (!isSupported$jscomp$inline_474) {
				var element$jscomp$inline_475 = document.createElement("div");
				element$jscomp$inline_475.setAttribute("oninput", "return;");
				isSupported$jscomp$inline_474 = "function" === typeof element$jscomp$inline_475.oninput;
			}
			JSCompiler_inline_result$jscomp$318 = isSupported$jscomp$inline_474;
		} else JSCompiler_inline_result$jscomp$318 = !1;
		isInputEventSupported = JSCompiler_inline_result$jscomp$318 && (!document.documentMode || 9 < document.documentMode);
	}
	function stopWatchingForValueChange() {
		activeElement$1 && (activeElement$1.detachEvent("onpropertychange", handlePropertyChange), activeElementInst$1 = activeElement$1 = null);
	}
	function handlePropertyChange(nativeEvent) {
		if ("value" === nativeEvent.propertyName && getInstIfValueChanged(activeElementInst$1)) {
			var dispatchQueue = [];
			createAndAccumulateChangeEvent(dispatchQueue, activeElementInst$1, nativeEvent, getEventTarget(nativeEvent));
			batchedUpdates$1(runEventInBatch, dispatchQueue);
		}
	}
	function handleEventsForInputEventPolyfill(domEventName, target, targetInst) {
		"focusin" === domEventName ? (stopWatchingForValueChange(), activeElement$1 = target, activeElementInst$1 = targetInst, activeElement$1.attachEvent("onpropertychange", handlePropertyChange)) : "focusout" === domEventName && stopWatchingForValueChange();
	}
	function getTargetInstForInputEventPolyfill(domEventName) {
		if ("selectionchange" === domEventName || "keyup" === domEventName || "keydown" === domEventName) return getInstIfValueChanged(activeElementInst$1);
	}
	function getTargetInstForClickEvent(domEventName, targetInst) {
		if ("click" === domEventName) return getInstIfValueChanged(targetInst);
	}
	function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
		if ("input" === domEventName || "change" === domEventName) return getInstIfValueChanged(targetInst);
	}
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	function shallowEqual(objA, objB) {
		if (objectIs(objA, objB)) return !0;
		if ("object" !== typeof objA || null === objA || "object" !== typeof objB || null === objB) return !1;
		var keysA = Object.keys(objA), keysB = Object.keys(objB);
		if (keysA.length !== keysB.length) return !1;
		for (keysB = 0; keysB < keysA.length; keysB++) {
			var currentKey = keysA[keysB];
			if (!hasOwnProperty.call(objB, currentKey) || !objectIs(objA[currentKey], objB[currentKey])) return !1;
		}
		return !0;
	}
	function getActiveElement(doc) {
		doc = doc || ("undefined" !== typeof document ? document : void 0);
		if ("undefined" === typeof doc) return null;
		try {
			return doc.activeElement || doc.body;
		} catch (e$20) {
			return doc.body;
		}
	}
	function getLeafNode(node) {
		for (; node && node.firstChild;) node = node.firstChild;
		return node;
	}
	function getNodeForCharacterOffset(root, offset) {
		var node = getLeafNode(root);
		root = 0;
		for (var nodeEnd; node;) {
			if (3 === node.nodeType) {
				nodeEnd = root + node.textContent.length;
				if (root <= offset && nodeEnd >= offset) return {
					node,
					offset: offset - root
				};
				root = nodeEnd;
			}
			a: {
				for (; node;) {
					if (node.nextSibling) {
						node = node.nextSibling;
						break a;
					}
					node = node.parentNode;
				}
				node = void 0;
			}
			node = getLeafNode(node);
		}
	}
	function containsNode(outerNode, innerNode) {
		return outerNode && innerNode ? outerNode === innerNode ? !0 : outerNode && 3 === outerNode.nodeType ? !1 : innerNode && 3 === innerNode.nodeType ? containsNode(outerNode, innerNode.parentNode) : "contains" in outerNode ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : !1 : !1;
	}
	function getActiveElementDeep(containerInfo) {
		containerInfo = null != containerInfo && null != containerInfo.ownerDocument && null != containerInfo.ownerDocument.defaultView ? containerInfo.ownerDocument.defaultView : window;
		for (var element = getActiveElement(containerInfo.document); element instanceof containerInfo.HTMLIFrameElement;) {
			try {
				var JSCompiler_inline_result = "string" === typeof element.contentWindow.location.href;
			} catch (err) {
				JSCompiler_inline_result = !1;
			}
			if (JSCompiler_inline_result) containerInfo = element.contentWindow;
			else break;
			element = getActiveElement(containerInfo.document);
		}
		return element;
	}
	function hasSelectionCapabilities(elem) {
		var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
		return nodeName && ("input" === nodeName && ("text" === elem.type || "search" === elem.type || "tel" === elem.type || "url" === elem.type || "password" === elem.type) || "textarea" === nodeName || "true" === elem.contentEditable);
	}
	var skipSelectionChangeEvent = canUseDOM && "documentMode" in document && 11 >= document.documentMode, activeElement = null, activeElementInst = null, lastSelection = null, mouseDown = !1;
	function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
		var doc = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget.document : 9 === nativeEventTarget.nodeType ? nativeEventTarget : nativeEventTarget.ownerDocument;
		mouseDown || null == activeElement || activeElement !== getActiveElement(doc) || (doc = activeElement, "selectionStart" in doc && hasSelectionCapabilities(doc) ? doc = {
			start: doc.selectionStart,
			end: doc.selectionEnd
		} : (doc = (doc.ownerDocument && doc.ownerDocument.defaultView || window).getSelection(), doc = {
			anchorNode: doc.anchorNode,
			anchorOffset: doc.anchorOffset,
			focusNode: doc.focusNode,
			focusOffset: doc.focusOffset
		}), lastSelection && shallowEqual(lastSelection, doc) || (lastSelection = doc, doc = accumulateTwoPhaseListeners(activeElementInst, "onSelect"), 0 < doc.length && (nativeEvent = new SyntheticEvent("onSelect", "select", null, nativeEvent, nativeEventTarget), dispatchQueue.push({
			event: nativeEvent,
			listeners: doc
		}), nativeEvent.target = activeElement)));
	}
	function makePrefixMap(styleProp, eventName) {
		var prefixes = {};
		prefixes[styleProp.toLowerCase()] = eventName.toLowerCase();
		prefixes["Webkit" + styleProp] = "webkit" + eventName;
		prefixes["Moz" + styleProp] = "moz" + eventName;
		return prefixes;
	}
	var vendorPrefixes = {
		animationend: makePrefixMap("Animation", "AnimationEnd"),
		animationiteration: makePrefixMap("Animation", "AnimationIteration"),
		animationstart: makePrefixMap("Animation", "AnimationStart"),
		transitionrun: makePrefixMap("Transition", "TransitionRun"),
		transitionstart: makePrefixMap("Transition", "TransitionStart"),
		transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
		transitionend: makePrefixMap("Transition", "TransitionEnd")
	}, prefixedEventNames = {}, style = {};
	canUseDOM && (style = document.createElement("div").style, "AnimationEvent" in window || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), "TransitionEvent" in window || delete vendorPrefixes.transitionend.transition);
	function getVendorPrefixedEventName(eventName) {
		if (prefixedEventNames[eventName]) return prefixedEventNames[eventName];
		if (!vendorPrefixes[eventName]) return eventName;
		var prefixMap = vendorPrefixes[eventName], styleProp;
		for (styleProp in prefixMap) if (prefixMap.hasOwnProperty(styleProp) && styleProp in style) return prefixedEventNames[eventName] = prefixMap[styleProp];
		return eventName;
	}
	var ANIMATION_END = getVendorPrefixedEventName("animationend"), ANIMATION_ITERATION = getVendorPrefixedEventName("animationiteration"), ANIMATION_START = getVendorPrefixedEventName("animationstart"), TRANSITION_RUN = getVendorPrefixedEventName("transitionrun"), TRANSITION_START = getVendorPrefixedEventName("transitionstart"), TRANSITION_CANCEL = getVendorPrefixedEventName("transitioncancel"), TRANSITION_END = getVendorPrefixedEventName("transitionend"), topLevelEventsToReactNames = /* @__PURE__ */ new Map(), simpleEventPluginEvents = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	simpleEventPluginEvents.push("scrollEnd");
	function registerSimpleEvent(domEventName, reactName) {
		topLevelEventsToReactNames.set(domEventName, reactName);
		registerTwoPhaseEvent(reactName, [domEventName]);
	}
	var globalClientIdCounter$1 = 0;
	function getViewTransitionName(props, instance) {
		if (null != props.name && "auto" !== props.name) return props.name;
		if (null !== instance.autoName) return instance.autoName;
		props = pendingEffectsRoot.identifierPrefix;
		var globalClientId = globalClientIdCounter$1++;
		props = "_" + props + "t_" + globalClientId.toString(32) + "_";
		return instance.autoName = props;
	}
	function getClassNameByType(classByType) {
		if (null == classByType || "string" === typeof classByType) return classByType;
		var className = null, activeTypes = pendingTransitionTypes;
		if (null !== activeTypes) for (var i = 0; i < activeTypes.length; i++) {
			var match = classByType[activeTypes[i]];
			if (null != match) {
				if ("none" === match) return "none";
				className = null == className ? match : className + (" " + match);
			}
		}
		return null == className ? classByType.default : className;
	}
	function getViewTransitionClassName(defaultClass, eventClass) {
		defaultClass = getClassNameByType(defaultClass);
		eventClass = getClassNameByType(eventClass);
		return null == eventClass ? "auto" === defaultClass ? null : defaultClass : "auto" === eventClass ? null : eventClass;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	}, concurrentQueues = [], concurrentQueuesIndex = 0, concurrentlyUpdatedLanes = 0;
	function finishQueueingConcurrentUpdates() {
		for (var endIndex = concurrentQueuesIndex, i = concurrentlyUpdatedLanes = concurrentQueuesIndex = 0; i < endIndex;) {
			var fiber = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var queue = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var update = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var lane = concurrentQueues[i];
			concurrentQueues[i++] = null;
			if (null !== queue && null !== update) {
				var pending = queue.pending;
				null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
				queue.pending = update;
			}
			0 !== lane && markUpdateLaneFromFiberToRoot(fiber, update, lane);
		}
	}
	function enqueueUpdate$1(fiber, queue, update, lane) {
		concurrentQueues[concurrentQueuesIndex++] = fiber;
		concurrentQueues[concurrentQueuesIndex++] = queue;
		concurrentQueues[concurrentQueuesIndex++] = update;
		concurrentQueues[concurrentQueuesIndex++] = lane;
		concurrentlyUpdatedLanes |= lane;
		fiber.lanes |= lane;
		fiber = fiber.alternate;
		null !== fiber && (fiber.lanes |= lane);
	}
	function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
		enqueueUpdate$1(fiber, queue, update, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function enqueueConcurrentRenderForLane(fiber, lane) {
		enqueueUpdate$1(fiber, null, null, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
		sourceFiber.lanes |= lane;
		var alternate = sourceFiber.alternate;
		null !== alternate && (alternate.lanes |= lane);
		for (var isHidden = !1, parent = sourceFiber.return; null !== parent;) parent.childLanes |= lane, alternate = parent.alternate, null !== alternate && (alternate.childLanes |= lane), 22 === parent.tag && (sourceFiber = parent.stateNode, null === sourceFiber || sourceFiber._visibility & 1 || (isHidden = !0)), sourceFiber = parent, parent = parent.return;
		return 3 === sourceFiber.tag ? (parent = sourceFiber.stateNode, isHidden && null !== update && (isHidden = 31 - clz32(lane), sourceFiber = parent.hiddenUpdates, alternate = sourceFiber[isHidden], null === alternate ? sourceFiber[isHidden] = [update] : alternate.push(update), update.lane = lane | 536870912), parent) : null;
	}
	function getRootForUpdatedFiber(sourceFiber) {
		if (50 < nestedUpdateCount) throw nestedUpdateCount = 0, rootWithNestedUpdates = null, Error(formatProdErrorMessage(185));
		for (var parent = sourceFiber.return; null !== parent;) sourceFiber = parent, parent = sourceFiber.return;
		return 3 === sourceFiber.tag ? sourceFiber.stateNode : null;
	}
	var emptyContextObject = {};
	function FiberNode(tag, pendingProps, key, mode) {
		this.tag = tag;
		this.key = key;
		this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
		this.index = 0;
		this.refCleanup = this.ref = null;
		this.pendingProps = pendingProps;
		this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
		this.mode = mode;
		this.subtreeFlags = this.flags = 0;
		this.deletions = null;
		this.childLanes = this.lanes = 0;
		this.alternate = null;
	}
	function createFiberImplClass(tag, pendingProps, key, mode) {
		return new FiberNode(tag, pendingProps, key, mode);
	}
	function shouldConstruct(Component) {
		Component = Component.prototype;
		return !(!Component || !Component.isReactComponent);
	}
	function createWorkInProgress(current, pendingProps) {
		var workInProgress = current.alternate;
		null === workInProgress ? (workInProgress = createFiberImplClass(current.tag, pendingProps, current.key, current.mode), workInProgress.elementType = current.elementType, workInProgress.type = current.type, workInProgress.stateNode = current.stateNode, workInProgress.alternate = current, current.alternate = workInProgress) : (workInProgress.pendingProps = pendingProps, workInProgress.type = current.type, workInProgress.flags = 0, workInProgress.subtreeFlags = 0, workInProgress.deletions = null);
		workInProgress.flags = current.flags & 0x47f00000;
		workInProgress.childLanes = current.childLanes;
		workInProgress.lanes = current.lanes;
		workInProgress.child = current.child;
		workInProgress.memoizedProps = current.memoizedProps;
		workInProgress.memoizedState = current.memoizedState;
		workInProgress.updateQueue = current.updateQueue;
		pendingProps = current.dependencies;
		workInProgress.dependencies = null === pendingProps ? null : {
			lanes: pendingProps.lanes,
			firstContext: pendingProps.firstContext
		};
		workInProgress.sibling = current.sibling;
		workInProgress.index = current.index;
		workInProgress.ref = current.ref;
		workInProgress.refCleanup = current.refCleanup;
		return workInProgress;
	}
	function resetWorkInProgress(workInProgress, renderLanes) {
		workInProgress.flags &= 0x47f00002;
		var current = workInProgress.alternate;
		null === current ? (workInProgress.childLanes = 0, workInProgress.lanes = renderLanes, workInProgress.child = null, workInProgress.subtreeFlags = 0, workInProgress.memoizedProps = null, workInProgress.memoizedState = null, workInProgress.updateQueue = null, workInProgress.dependencies = null, workInProgress.stateNode = null) : (workInProgress.childLanes = current.childLanes, workInProgress.lanes = current.lanes, workInProgress.child = current.child, workInProgress.subtreeFlags = 0, workInProgress.deletions = null, workInProgress.memoizedProps = current.memoizedProps, workInProgress.memoizedState = current.memoizedState, workInProgress.updateQueue = current.updateQueue, workInProgress.type = current.type, renderLanes = current.dependencies, workInProgress.dependencies = null === renderLanes ? null : {
			lanes: renderLanes.lanes,
			firstContext: renderLanes.firstContext
		});
		return workInProgress;
	}
	function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
		var fiberTag = 0;
		owner = type;
		if ("function" === typeof owner) shouldConstruct(owner) && (fiberTag = 1);
		else if ("string" === typeof owner) fiberTag = isHostHoistableType(type, pendingProps, contextStackCursor.current) ? 26 : "html" === type || "head" === type || "body" === type ? 27 : 5;
		else a: switch (owner) {
			case REACT_ACTIVITY_TYPE: return type = createFiberImplClass(31, pendingProps, key, mode), type.elementType = REACT_ACTIVITY_TYPE, type.lanes = lanes, type;
			case REACT_FRAGMENT_TYPE: return createFiberFromFragment(pendingProps.children, mode, lanes, key);
			case REACT_STRICT_MODE_TYPE:
				fiberTag = 8;
				mode |= 24;
				break;
			case REACT_PROFILER_TYPE: return type = createFiberImplClass(12, pendingProps, key, mode | 2), type.elementType = REACT_PROFILER_TYPE, type.lanes = lanes, type;
			case REACT_SUSPENSE_TYPE: return type = createFiberImplClass(13, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_TYPE, type.lanes = lanes, type;
			case REACT_SUSPENSE_LIST_TYPE: return type = createFiberImplClass(19, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_LIST_TYPE, type.lanes = lanes, type;
			case REACT_LEGACY_HIDDEN_TYPE:
			case REACT_VIEW_TRANSITION_TYPE: return type = mode | 32, type = createFiberImplClass(30, pendingProps, key, type), type.elementType = REACT_VIEW_TRANSITION_TYPE, type.lanes = lanes, type.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, type;
			default:
				if ("object" === typeof owner && null !== owner) switch (owner.$$typeof) {
					case REACT_CONTEXT_TYPE:
						fiberTag = 10;
						break a;
					case REACT_CONSUMER_TYPE:
						fiberTag = 9;
						break a;
					case REACT_FORWARD_REF_TYPE:
						fiberTag = 11;
						break a;
					case REACT_MEMO_TYPE:
						fiberTag = 14;
						break a;
					case REACT_LAZY_TYPE:
						fiberTag = 16;
						owner = null;
						break a;
				}
				fiberTag = 29;
				pendingProps = Error(formatProdErrorMessage(130, null === type ? "null" : typeof type, ""));
				owner = null;
		}
		key = createFiberImplClass(fiberTag, pendingProps, key, mode);
		key.elementType = type;
		key.type = owner;
		key.lanes = lanes;
		return key;
	}
	function createFiberFromFragment(elements, mode, lanes, key) {
		elements = createFiberImplClass(7, elements, key, mode);
		elements.lanes = lanes;
		return elements;
	}
	function createFiberFromText(content, mode, lanes) {
		content = createFiberImplClass(6, content, null, mode);
		content.lanes = lanes;
		return content;
	}
	function createFiberFromDehydratedFragment(dehydratedNode) {
		var fiber = createFiberImplClass(18, null, null, 0);
		fiber.stateNode = dehydratedNode;
		return fiber;
	}
	function createFiberFromPortal(portal, mode, lanes) {
		mode = createFiberImplClass(4, null !== portal.children ? portal.children : [], portal.key, mode);
		mode.lanes = lanes;
		mode.stateNode = {
			containerInfo: portal.containerInfo,
			pendingChildren: null,
			implementation: portal.implementation
		};
		return mode;
	}
	var CapturedStacks = /* @__PURE__ */ new WeakMap();
	function createCapturedValueAtFiber(value, source) {
		if ("object" === typeof value && null !== value) {
			var existing = CapturedStacks.get(value);
			if (void 0 !== existing) return existing;
			source = {
				value,
				source,
				stack: getStackByFiberInDevAndProd(source)
			};
			CapturedStacks.set(value, source);
			return source;
		}
		return {
			value,
			source,
			stack: getStackByFiberInDevAndProd(source)
		};
	}
	var forkStack = [], forkStackIndex = 0, treeForkProvider = null, treeForkCount = 0, idStack = [], idStackIndex = 0, treeContextProvider = null, treeContextId = 1, treeContextOverflow = "";
	function pushTreeFork(workInProgress, totalChildren) {
		forkStack[forkStackIndex++] = treeForkCount;
		forkStack[forkStackIndex++] = treeForkProvider;
		treeForkProvider = workInProgress;
		treeForkCount = totalChildren;
	}
	function pushTreeId(workInProgress, totalChildren, index) {
		idStack[idStackIndex++] = treeContextId;
		idStack[idStackIndex++] = treeContextOverflow;
		idStack[idStackIndex++] = treeContextProvider;
		treeContextProvider = workInProgress;
		var baseIdWithLeadingBit = treeContextId;
		workInProgress = treeContextOverflow;
		var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
		baseIdWithLeadingBit &= ~(1 << baseLength);
		index += 1;
		var length = 32 - clz32(totalChildren) + baseLength;
		if (30 < length) {
			var numberOfOverflowBits = baseLength - baseLength % 5;
			length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
			baseIdWithLeadingBit >>= numberOfOverflowBits;
			baseLength -= numberOfOverflowBits;
			treeContextId = 1 << 32 - clz32(totalChildren) + baseLength | index << baseLength | baseIdWithLeadingBit;
			treeContextOverflow = length + workInProgress;
		} else treeContextId = 1 << length | index << baseLength | baseIdWithLeadingBit, treeContextOverflow = workInProgress;
	}
	function pushMaterializedTreeId(workInProgress) {
		null !== workInProgress.return && (pushTreeFork(workInProgress, 1), pushTreeId(workInProgress, 1, 0));
	}
	function popTreeContext(workInProgress) {
		for (; workInProgress === treeForkProvider;) treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
		for (; workInProgress === treeContextProvider;) treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
	}
	function restoreSuspendedTreeContext(workInProgress, suspendedContext) {
		idStack[idStackIndex++] = treeContextId;
		idStack[idStackIndex++] = treeContextOverflow;
		idStack[idStackIndex++] = treeContextProvider;
		treeContextId = suspendedContext.id;
		treeContextOverflow = suspendedContext.overflow;
		treeContextProvider = workInProgress;
	}
	var hydrationParentFiber = null, nextHydratableInstance = null, isHydrating = !1, hydrationErrors = null, rootOrSingletonContext = !1, HydrationMismatchException = Error(formatProdErrorMessage(519));
	function throwOnHydrationMismatch(fiber) {
		queueHydrationError(createCapturedValueAtFiber(Error(formatProdErrorMessage(418, 1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML", "")), fiber));
		throw HydrationMismatchException;
	}
	function prepareToHydrateHostInstance(fiber) {
		var instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
		instance[internalInstanceKey] = fiber;
		instance[internalPropsKey] = props;
		switch (type) {
			case "dialog":
				listenToNonDelegatedEvent("cancel", instance);
				listenToNonDelegatedEvent("close", instance);
				break;
			case "iframe":
			case "object":
			case "embed":
				listenToNonDelegatedEvent("load", instance);
				break;
			case "video":
			case "audio":
				for (type = 0; type < mediaEventTypes.length; type++) listenToNonDelegatedEvent(mediaEventTypes[type], instance);
				break;
			case "source":
				listenToNonDelegatedEvent("error", instance);
				break;
			case "img":
			case "image":
			case "link":
				listenToNonDelegatedEvent("error", instance);
				listenToNonDelegatedEvent("load", instance);
				break;
			case "details":
				listenToNonDelegatedEvent("toggle", instance);
				break;
			case "input":
				listenToNonDelegatedEvent("invalid", instance);
				initInput(instance, props.value, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name, !0);
				break;
			case "select":
				listenToNonDelegatedEvent("invalid", instance);
				break;
			case "textarea": listenToNonDelegatedEvent("invalid", instance), initTextarea(instance, props.value, props.defaultValue, props.children);
		}
		type = props.children;
		"string" !== typeof type && "number" !== typeof type && "bigint" !== typeof type || instance.textContent === "" + type || !0 === props.suppressHydrationWarning || checkForUnmatchedText(instance.textContent, type) ? (null != props.popover && (listenToNonDelegatedEvent("beforetoggle", instance), listenToNonDelegatedEvent("toggle", instance)), null != props.onScroll && listenToNonDelegatedEvent("scroll", instance), null != props.onScrollEnd && listenToNonDelegatedEvent("scrollend", instance), null != props.onClick && (instance.onclick = noop$1), instance = !0) : instance = !1;
		instance || throwOnHydrationMismatch(fiber, !0);
	}
	function popToNextHostParent(fiber) {
		for (hydrationParentFiber = fiber.return; hydrationParentFiber;) switch (hydrationParentFiber.tag) {
			case 5:
			case 31:
			case 13:
				rootOrSingletonContext = !1;
				return;
			case 27:
			case 3:
				rootOrSingletonContext = !0;
				return;
			default: hydrationParentFiber = hydrationParentFiber.return;
		}
	}
	function popHydrationState(fiber) {
		if (fiber !== hydrationParentFiber) return !1;
		if (!isHydrating) return popToNextHostParent(fiber), isHydrating = !0, !1;
		var tag = fiber.tag, JSCompiler_temp;
		if (JSCompiler_temp = 3 !== tag && 27 !== tag) {
			if (JSCompiler_temp = 5 === tag) JSCompiler_temp = fiber.type, JSCompiler_temp = !("form" !== JSCompiler_temp && "button" !== JSCompiler_temp) || shouldSetTextContent(fiber.type, fiber.memoizedProps);
			JSCompiler_temp = !JSCompiler_temp;
		}
		JSCompiler_temp && nextHydratableInstance && throwOnHydrationMismatch(fiber);
		popToNextHostParent(fiber);
		if (13 === tag) {
			fiber = fiber.memoizedState;
			fiber = null !== fiber ? fiber.dehydrated : null;
			if (!fiber) throw Error(formatProdErrorMessage(317));
			nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
		} else if (31 === tag) {
			fiber = fiber.memoizedState;
			fiber = null !== fiber ? fiber.dehydrated : null;
			if (!fiber) throw Error(formatProdErrorMessage(317));
			nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
		} else 27 === tag ? (tag = nextHydratableInstance, isSingletonScope(fiber.type) ? (fiber = previousHydratableOnEnteringScopedSingleton, previousHydratableOnEnteringScopedSingleton = null, nextHydratableInstance = fiber) : nextHydratableInstance = tag) : nextHydratableInstance = hydrationParentFiber ? getNextHydratable(fiber.stateNode.nextSibling) : null;
		return !0;
	}
	function resetHydrationState() {
		nextHydratableInstance = hydrationParentFiber = null;
		isHydrating = !1;
	}
	function upgradeHydrationErrorsToRecoverable() {
		var queuedErrors = hydrationErrors;
		null !== queuedErrors && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = queuedErrors : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, queuedErrors), hydrationErrors = null);
		return queuedErrors;
	}
	function queueHydrationError(error) {
		null === hydrationErrors ? hydrationErrors = [error] : hydrationErrors.push(error);
	}
	var valueCursor = createCursor(null), currentlyRenderingFiber$1 = null, lastContextDependency = null;
	function pushProvider(providerFiber, context, nextValue) {
		push(valueCursor, context._currentValue);
		context._currentValue = nextValue;
	}
	function popProvider(context) {
		context._currentValue = valueCursor.current;
		pop(valueCursor);
	}
	function scheduleContextWorkOnParentPath(parent, renderLanes, propagationRoot) {
		for (; null !== parent;) {
			var alternate = parent.alternate;
			(parent.childLanes & renderLanes) !== renderLanes ? (parent.childLanes |= renderLanes, null !== alternate && (alternate.childLanes |= renderLanes)) : null !== alternate && (alternate.childLanes & renderLanes) !== renderLanes && (alternate.childLanes |= renderLanes);
			if (parent === propagationRoot) break;
			parent = parent.return;
		}
	}
	function propagateContextChanges(workInProgress, contexts, renderLanes, forcePropagateEntireTree) {
		var fiber = workInProgress.child;
		null !== fiber && (fiber.return = workInProgress);
		for (; null !== fiber;) {
			var list = fiber.dependencies;
			if (null !== list) {
				var nextFiber = fiber.child;
				list = list.firstContext;
				a: for (; null !== list;) {
					var dependency = list;
					list = fiber;
					for (var i = 0; i < contexts.length; i++) if (dependency.context === contexts[i]) {
						list.lanes |= renderLanes;
						dependency = list.alternate;
						null !== dependency && (dependency.lanes |= renderLanes);
						scheduleContextWorkOnParentPath(list.return, renderLanes, workInProgress);
						forcePropagateEntireTree || (nextFiber = null);
						break a;
					}
					list = dependency.next;
				}
			} else if (18 === fiber.tag) {
				nextFiber = fiber.return;
				if (null === nextFiber) throw Error(formatProdErrorMessage(341));
				nextFiber.lanes |= renderLanes;
				list = nextFiber.alternate;
				null !== list && (list.lanes |= renderLanes);
				scheduleContextWorkOnParentPath(nextFiber, renderLanes, workInProgress);
				nextFiber = null;
			} else 13 === fiber.tag && null !== fiber.memoizedState && null === fiber.memoizedState.dehydrated ? (fiber.lanes |= renderLanes, nextFiber = fiber.alternate, null !== nextFiber && (nextFiber.lanes |= renderLanes), scheduleContextWorkOnParentPath(fiber.return, renderLanes, workInProgress), nextFiber = fiber.child, nextFiber = null !== nextFiber ? nextFiber.sibling : null) : nextFiber = fiber.child;
			if (null !== nextFiber) nextFiber.return = fiber;
			else for (nextFiber = fiber; null !== nextFiber;) {
				if (nextFiber === workInProgress) {
					nextFiber = null;
					break;
				}
				fiber = nextFiber.sibling;
				if (null !== fiber) {
					fiber.return = nextFiber.return;
					nextFiber = fiber;
					break;
				}
				nextFiber = nextFiber.return;
			}
			fiber = nextFiber;
		}
	}
	function propagateParentContextChanges(current, workInProgress, renderLanes, forcePropagateEntireTree) {
		current = null;
		for (var parent = workInProgress, isInsidePropagationBailout = !1; null !== parent;) {
			if (!isInsidePropagationBailout) {
				if (0 !== (parent.flags & 524288)) isInsidePropagationBailout = !0;
				else if (0 !== (parent.flags & 262144)) break;
			}
			if (10 === parent.tag) {
				var currentParent = parent.alternate;
				if (null === currentParent) throw Error(formatProdErrorMessage(387));
				currentParent = currentParent.memoizedProps;
				if (null !== currentParent) {
					var context = parent.type;
					objectIs(parent.pendingProps.value, currentParent.value) || (null !== current ? current.push(context) : current = [context]);
				}
			} else if (parent === hostTransitionProviderCursor.current) {
				currentParent = parent.alternate;
				if (null === currentParent) throw Error(formatProdErrorMessage(387));
				currentParent.memoizedState.memoizedState !== parent.memoizedState.memoizedState && (null !== current ? current.push(HostTransitionContext) : current = [HostTransitionContext]);
			}
			parent = parent.return;
		}
		null !== current && propagateContextChanges(workInProgress, current, renderLanes, forcePropagateEntireTree);
		workInProgress.flags |= 262144;
		return null !== current;
	}
	function checkIfContextChanged(currentDependencies) {
		for (currentDependencies = currentDependencies.firstContext; null !== currentDependencies;) {
			if (!objectIs(currentDependencies.context._currentValue, currentDependencies.memoizedValue)) return !0;
			currentDependencies = currentDependencies.next;
		}
		return !1;
	}
	function prepareToReadContext(workInProgress) {
		currentlyRenderingFiber$1 = workInProgress;
		lastContextDependency = null;
		workInProgress = workInProgress.dependencies;
		null !== workInProgress && (workInProgress.firstContext = null);
	}
	function readContext(context) {
		return readContextForConsumer(currentlyRenderingFiber$1, context);
	}
	function readContextDuringReconciliation(consumer, context) {
		null === currentlyRenderingFiber$1 && prepareToReadContext(consumer);
		return readContextForConsumer(consumer, context);
	}
	function readContextForConsumer(consumer, context) {
		var value = context._currentValue;
		context = {
			context,
			memoizedValue: value,
			next: null
		};
		if (null === lastContextDependency) {
			if (null === consumer) throw Error(formatProdErrorMessage(308));
			lastContextDependency = context;
			consumer.dependencies = {
				lanes: 0,
				firstContext: context
			};
			consumer.flags |= 524288;
		} else lastContextDependency = lastContextDependency.next = context;
		return value;
	}
	var AbortControllerLocal = "undefined" !== typeof AbortController ? AbortController : function() {
		var listeners = [], signal = this.signal = {
			aborted: !1,
			addEventListener: function(type, listener) {
				listeners.push(listener);
			}
		};
		this.abort = function() {
			signal.aborted = !0;
			listeners.forEach(function(listener) {
				return listener();
			});
		};
	}, scheduleCallback$2 = Scheduler.unstable_scheduleCallback, NormalPriority = Scheduler.unstable_NormalPriority, CacheContext = {
		$$typeof: REACT_CONTEXT_TYPE,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function createCache() {
		return {
			controller: new AbortControllerLocal(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function releaseCache(cache) {
		cache.refCount--;
		0 === cache.refCount && scheduleCallback$2(NormalPriority, function() {
			cache.controller.abort();
		});
	}
	function queueTransitionTypes(root, transitionTypes) {
		if (0 !== (root.pendingLanes & 4194048)) {
			var queued = root.transitionTypes;
			null === queued && (queued = root.transitionTypes = []);
			for (root = 0; root < transitionTypes.length; root++) {
				var transitionType = transitionTypes[root];
				-1 === queued.indexOf(transitionType) && queued.push(transitionType);
			}
		}
	}
	var entangledTransitionTypes = null;
	function claimQueuedTransitionTypes(root) {
		var claimed = root.transitionTypes;
		root.transitionTypes = null;
		return claimed;
	}
	var currentEntangledListeners = null, currentEntangledPendingCount = 0, currentEntangledLane = 0, currentEntangledActionThenable = null;
	function entangleAsyncAction(transition, thenable) {
		if (null === currentEntangledListeners) {
			var entangledListeners = currentEntangledListeners = [];
			currentEntangledPendingCount = 0;
			currentEntangledLane = requestTransitionLane();
			currentEntangledActionThenable = {
				status: "pending",
				value: void 0,
				then: function(resolve) {
					entangledListeners.push(resolve);
				}
			};
		}
		currentEntangledPendingCount++;
		thenable.then(pingEngtangledActionScope, pingEngtangledActionScope);
		return thenable;
	}
	function pingEngtangledActionScope() {
		if (0 === --currentEntangledPendingCount && (entangledTransitionTypes = null, null !== currentEntangledListeners)) {
			null !== currentEntangledActionThenable && (currentEntangledActionThenable.status = "fulfilled");
			var listeners = currentEntangledListeners;
			currentEntangledListeners = null;
			currentEntangledLane = 0;
			currentEntangledActionThenable = null;
			for (var i = 0; i < listeners.length; i++) (0, listeners[i])();
		}
	}
	function chainThenableValue(thenable, result) {
		var listeners = [], thenableWithOverride = {
			status: "pending",
			value: null,
			reason: null,
			then: function(resolve) {
				listeners.push(resolve);
			}
		};
		thenable.then(function() {
			thenableWithOverride.status = "fulfilled";
			thenableWithOverride.value = result;
			for (var i = 0; i < listeners.length; i++) (0, listeners[i])(result);
		}, function(error) {
			thenableWithOverride.status = "rejected";
			thenableWithOverride.reason = error;
			for (error = 0; error < listeners.length; error++) (0, listeners[error])(void 0);
		});
		return thenableWithOverride;
	}
	var prevOnStartTransitionFinish = ReactSharedInternals.S;
	ReactSharedInternals.S = function(transition, returnValue) {
		globalMostRecentTransitionTime = now();
		"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && entangleAsyncAction(transition, returnValue);
		if (null !== entangledTransitionTypes) for (var root$28 = firstScheduledRoot; null !== root$28;) queueTransitionTypes(root$28, entangledTransitionTypes), root$28 = root$28.next;
		root$28 = transition.types;
		if (null !== root$28) {
			for (var root$29 = firstScheduledRoot; null !== root$29;) queueTransitionTypes(root$29, root$28), root$29 = root$29.next;
			if (0 !== currentEntangledLane) {
				root$29 = entangledTransitionTypes;
				null === root$29 && (root$29 = entangledTransitionTypes = []);
				for (var i = 0; i < root$28.length; i++) {
					var transitionType = root$28[i];
					-1 === root$29.indexOf(transitionType) && root$29.push(transitionType);
				}
			}
		}
		null !== prevOnStartTransitionFinish && prevOnStartTransitionFinish(transition, returnValue);
	};
	var resumedCache = createCursor(null);
	function peekCacheFromPool() {
		var cacheResumedFromPreviousRender = resumedCache.current;
		return null !== cacheResumedFromPreviousRender ? cacheResumedFromPreviousRender : workInProgressRoot.pooledCache;
	}
	function pushTransition(offscreenWorkInProgress, prevCachePool) {
		null === prevCachePool ? push(resumedCache, resumedCache.current) : push(resumedCache, prevCachePool.pool);
	}
	function getSuspendedCache() {
		var cacheFromPool = peekCacheFromPool();
		return null === cacheFromPool ? null : {
			parent: CacheContext._currentValue,
			pool: cacheFromPool
		};
	}
	var SuspenseException = Error(formatProdErrorMessage(460)), SuspenseyCommitException = Error(formatProdErrorMessage(474)), SuspenseActionException = Error(formatProdErrorMessage(542)), noopSuspenseyCommitThenable = { then: function() {} };
	function isThenableResolved(thenable) {
		thenable = thenable.status;
		return "fulfilled" === thenable || "rejected" === thenable;
	}
	function trackUsedThenable(thenableState, thenable, index) {
		index = thenableState[index];
		void 0 === index ? thenableState.push(thenable) : index !== thenable && (thenable.then(noop$1, noop$1), thenable = index);
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected":
				thenableState = thenable.reason;
				checkIfUseWrappedInAsyncCatch(thenableState);
				if (void 0 === thenableState && !("reason" in thenable)) throw Error(formatProdErrorMessage(600));
				throw thenableState;
			default:
				if ("string" === typeof thenable.status) thenable.then(noop$1, noop$1);
				else {
					thenableState = workInProgressRoot;
					if (null !== thenableState && 100 < thenableState.shellSuspendCounter) throw Error(formatProdErrorMessage(482));
					thenableState = thenable;
					thenableState.status = "pending";
					thenableState.then(function(fulfilledValue) {
						if ("pending" === thenable.status) {
							var fulfilledThenable = thenable;
							fulfilledThenable.status = "fulfilled";
							fulfilledThenable.value = fulfilledValue;
						}
					}, function(error) {
						if ("pending" === thenable.status) {
							var rejectedThenable = thenable;
							rejectedThenable.status = "rejected";
							rejectedThenable.reason = error;
						}
					});
				}
				switch (thenable.status) {
					case "fulfilled": return thenable.value;
					case "rejected": throw thenableState = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState), thenableState;
				}
				suspendedThenable = thenable;
				throw SuspenseException;
		}
	}
	function resolveLazy(lazyType) {
		try {
			return (0, lazyType._init)(lazyType._payload);
		} catch (x) {
			if (null !== x && "object" === typeof x && "function" === typeof x.then) throw suspendedThenable = x, SuspenseException;
			throw x;
		}
	}
	var suspendedThenable = null;
	function getSuspendedThenable() {
		if (null === suspendedThenable) throw Error(formatProdErrorMessage(459));
		var thenable = suspendedThenable;
		suspendedThenable = null;
		return thenable;
	}
	function checkIfUseWrappedInAsyncCatch(rejectedReason) {
		if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException) throw Error(formatProdErrorMessage(483));
	}
	var thenableState$1 = null, thenableIndexCounter$1 = 0;
	function unwrapThenable(thenable) {
		var index = thenableIndexCounter$1;
		thenableIndexCounter$1 += 1;
		null === thenableState$1 && (thenableState$1 = []);
		return trackUsedThenable(thenableState$1, thenable, index);
	}
	function coerceRef(workInProgress, element) {
		element = element.props.ref;
		workInProgress.ref = void 0 !== element ? element : null;
	}
	function throwOnInvalidObjectTypeImpl(returnFiber, newChild) {
		if (newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE) throw Error(formatProdErrorMessage(525));
		returnFiber = Object.prototype.toString.call(newChild);
		throw Error(formatProdErrorMessage(31, "[object Object]" === returnFiber ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : returnFiber));
	}
	function createChildReconciler(shouldTrackSideEffects) {
		function deleteChild(returnFiber, childToDelete) {
			if (shouldTrackSideEffects) {
				var deletions = returnFiber.deletions;
				null === deletions ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= 16) : deletions.push(childToDelete);
			}
		}
		function deleteRemainingChildren(returnFiber, currentFirstChild) {
			if (!shouldTrackSideEffects) return null;
			for (; null !== currentFirstChild;) deleteChild(returnFiber, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
			return null;
		}
		function mapRemainingChildren(currentFirstChild) {
			for (var existingChildren = /* @__PURE__ */ new Map(); null !== currentFirstChild;) null === currentFirstChild.key ? existingChildren.set(currentFirstChild.index, currentFirstChild) : existingChildren.set(currentFirstChild.key, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
			return existingChildren;
		}
		function useFiber(fiber, pendingProps) {
			fiber = createWorkInProgress(fiber, pendingProps);
			fiber.index = 0;
			fiber.sibling = null;
			return fiber;
		}
		function placeChild(newFiber, lastPlacedIndex, newIndex) {
			newFiber.index = newIndex;
			if (!shouldTrackSideEffects) return newFiber.flags |= 1048576, lastPlacedIndex;
			newIndex = newFiber.alternate;
			if (null !== newIndex) return newIndex = newIndex.index, newIndex < lastPlacedIndex ? (newFiber.flags |= 2, lastPlacedIndex) : newIndex;
			newFiber.flags |= 0x8000002;
			return lastPlacedIndex;
		}
		function placeSingleChild(newFiber) {
			shouldTrackSideEffects && null === newFiber.alternate && (newFiber.flags |= 0x8000002);
			return newFiber;
		}
		function updateTextNode(returnFiber, current, textContent, lanes) {
			if (null === current || 6 !== current.tag) return current = createFiberFromText(textContent, returnFiber.mode, lanes), current.return = returnFiber, current;
			current = useFiber(current, textContent);
			current.return = returnFiber;
			return current;
		}
		function updateElement(returnFiber, current, element, lanes) {
			var elementType = element.type;
			if (elementType === REACT_FRAGMENT_TYPE) return returnFiber = updateFragment(returnFiber, current, element.props.children, lanes, element.key), coerceRef(returnFiber, element), returnFiber;
			if (null !== current && (current.elementType === elementType || "object" === typeof elementType && null !== elementType && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current.type)) return current = useFiber(current, element.props), coerceRef(current, element), current.return = returnFiber, current;
			current = createFiberFromTypeAndProps(element.type, element.key, element.props, null, returnFiber.mode, lanes);
			coerceRef(current, element);
			current.return = returnFiber;
			return current;
		}
		function updatePortal(returnFiber, current, portal, lanes) {
			if (null === current || 4 !== current.tag || current.stateNode.containerInfo !== portal.containerInfo || current.stateNode.implementation !== portal.implementation) return current = createFiberFromPortal(portal, returnFiber.mode, lanes), current.return = returnFiber, current;
			current = useFiber(current, portal.children || []);
			current.return = returnFiber;
			return current;
		}
		function updateFragment(returnFiber, current, fragment, lanes, key) {
			if (null === current || 7 !== current.tag) return current = createFiberFromFragment(fragment, returnFiber.mode, lanes, key), current.return = returnFiber, current;
			current = useFiber(current, fragment);
			current.return = returnFiber;
			return current;
		}
		function createChild(returnFiber, newChild, lanes) {
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return newChild = createFiberFromText("" + newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, lanes;
					case REACT_PORTAL_TYPE: return newChild = createFiberFromPortal(newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), createChild(returnFiber, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return newChild = createFiberFromFragment(newChild, returnFiber.mode, lanes, null), newChild.return = returnFiber, newChild;
				if ("function" === typeof newChild.then) return createChild(returnFiber, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return createChild(returnFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function updateSlot(returnFiber, oldFiber, newChild, lanes) {
			var key = null !== oldFiber ? oldFiber.key : null;
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return null !== key ? null : updateTextNode(returnFiber, oldFiber, "" + newChild, lanes);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return newChild.key === key ? updateElement(returnFiber, oldFiber, newChild, lanes) : null;
					case REACT_PORTAL_TYPE: return newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null;
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), updateSlot(returnFiber, oldFiber, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return null !== key ? null : updateFragment(returnFiber, oldFiber, newChild, lanes, null);
				if ("function" === typeof newChild.then) return updateSlot(returnFiber, oldFiber, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return updateSlot(returnFiber, oldFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return existingChildren = existingChildren.get(newIdx) || null, updateTextNode(returnFiber, existingChildren, "" + newChild, lanes);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return existingChildren = existingChildren.get(null === newChild.key ? newIdx : newChild.key) || null, updateElement(returnFiber, existingChildren, newChild, lanes);
					case REACT_PORTAL_TYPE: return existingChildren = existingChildren.get(null === newChild.key ? newIdx : newChild.key) || null, updatePortal(returnFiber, existingChildren, newChild, lanes);
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return existingChildren = existingChildren.get(newIdx) || null, updateFragment(returnFiber, existingChildren, newChild, lanes, null);
				if ("function" === typeof newChild.then) return updateFromMap(existingChildren, returnFiber, newIdx, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return updateFromMap(existingChildren, returnFiber, newIdx, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
			for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null; null !== oldFiber && newIdx < newChildren.length; newIdx++) {
				oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
				var newFiber = updateSlot(returnFiber, oldFiber, newChildren[newIdx], lanes);
				if (null === newFiber) {
					null === oldFiber && (oldFiber = nextOldFiber);
					break;
				}
				shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
				currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
				null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
				previousNewFiber = newFiber;
				oldFiber = nextOldFiber;
			}
			if (newIdx === newChildren.length) return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
			if (null === oldFiber) {
				for (; newIdx < newChildren.length; newIdx++) oldFiber = createChild(returnFiber, newChildren[newIdx], lanes), null !== oldFiber && (currentFirstChild = placeChild(oldFiber, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = oldFiber : previousNewFiber.sibling = oldFiber, previousNewFiber = oldFiber);
				isHydrating && pushTreeFork(returnFiber, newIdx);
				return resultingFirstChild;
			}
			for (oldFiber = mapRemainingChildren(oldFiber); newIdx < newChildren.length; newIdx++) nextOldFiber = updateFromMap(oldFiber, returnFiber, newIdx, newChildren[newIdx], lanes), null !== nextOldFiber && (shouldTrackSideEffects && (newFiber = nextOldFiber.alternate, null !== newFiber && oldFiber.delete(null === newFiber.key ? newIdx : newFiber.key)), currentFirstChild = placeChild(nextOldFiber, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = nextOldFiber : previousNewFiber.sibling = nextOldFiber, previousNewFiber = nextOldFiber);
			shouldTrackSideEffects && oldFiber.forEach(function(child) {
				return deleteChild(returnFiber, child);
			});
			isHydrating && pushTreeFork(returnFiber, newIdx);
			return resultingFirstChild;
		}
		function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
			if (null == newChildren) throw Error(formatProdErrorMessage(151));
			for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null, step = newChildren.next(); null !== oldFiber && !step.done; newIdx++, step = newChildren.next()) {
				oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
				var newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
				if (null === newFiber) {
					null === oldFiber && (oldFiber = nextOldFiber);
					break;
				}
				shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
				currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
				null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
				previousNewFiber = newFiber;
				oldFiber = nextOldFiber;
			}
			if (step.done) return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
			if (null === oldFiber) {
				for (; !step.done; newIdx++, step = newChildren.next()) step = createChild(returnFiber, step.value, lanes), null !== step && (currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
				isHydrating && pushTreeFork(returnFiber, newIdx);
				return resultingFirstChild;
			}
			for (oldFiber = mapRemainingChildren(oldFiber); !step.done; newIdx++, step = newChildren.next()) step = updateFromMap(oldFiber, returnFiber, newIdx, step.value, lanes), null !== step && (shouldTrackSideEffects && (nextOldFiber = step.alternate, null !== nextOldFiber && oldFiber.delete(null === nextOldFiber.key ? newIdx : nextOldFiber.key)), currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
			shouldTrackSideEffects && oldFiber.forEach(function(child) {
				return deleteChild(returnFiber, child);
			});
			isHydrating && pushTreeFork(returnFiber, newIdx);
			return resultingFirstChild;
		}
		function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
			"object" === typeof newChild && null !== newChild && newChild.type === REACT_FRAGMENT_TYPE && null === newChild.key && void 0 === newChild.props.ref && (newChild = newChild.props.children);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE:
						a: {
							for (var key = newChild.key; null !== currentFirstChild;) {
								if (currentFirstChild.key === key) {
									key = newChild.type;
									if (key === REACT_FRAGMENT_TYPE) {
										if (7 === currentFirstChild.tag) {
											deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
											lanes = useFiber(currentFirstChild, newChild.props.children);
											coerceRef(lanes, newChild);
											lanes.return = returnFiber;
											returnFiber = lanes;
											break a;
										}
									} else if (currentFirstChild.elementType === key || "object" === typeof key && null !== key && key.$$typeof === REACT_LAZY_TYPE && resolveLazy(key) === currentFirstChild.type) {
										deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
										lanes = useFiber(currentFirstChild, newChild.props);
										coerceRef(lanes, newChild);
										lanes.return = returnFiber;
										returnFiber = lanes;
										break a;
									}
									deleteRemainingChildren(returnFiber, currentFirstChild);
									break;
								} else deleteChild(returnFiber, currentFirstChild);
								currentFirstChild = currentFirstChild.sibling;
							}
							newChild.type === REACT_FRAGMENT_TYPE ? (lanes = createFiberFromFragment(newChild.props.children, returnFiber.mode, lanes, newChild.key), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes) : (lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes);
						}
						return placeSingleChild(returnFiber);
					case REACT_PORTAL_TYPE:
						a: {
							for (key = newChild.key; null !== currentFirstChild;) {
								if (currentFirstChild.key === key) if (4 === currentFirstChild.tag && currentFirstChild.stateNode.containerInfo === newChild.containerInfo && currentFirstChild.stateNode.implementation === newChild.implementation) {
									deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
									lanes = useFiber(currentFirstChild, newChild.children || []);
									lanes.return = returnFiber;
									returnFiber = lanes;
									break a;
								} else {
									deleteRemainingChildren(returnFiber, currentFirstChild);
									break;
								}
								else deleteChild(returnFiber, currentFirstChild);
								currentFirstChild = currentFirstChild.sibling;
							}
							lanes = createFiberFromPortal(newChild, returnFiber.mode, lanes);
							lanes.return = returnFiber;
							returnFiber = lanes;
						}
						return placeSingleChild(returnFiber);
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
				}
				if (isArrayImpl(newChild)) return reconcileChildrenArray(returnFiber, currentFirstChild, newChild, lanes);
				if (getIteratorFn(newChild)) {
					key = getIteratorFn(newChild);
					if ("function" !== typeof key) throw Error(formatProdErrorMessage(150));
					newChild = key.call(newChild);
					return reconcileChildrenIterator(returnFiber, currentFirstChild, newChild, lanes);
				}
				if ("function" === typeof newChild.then) return reconcileChildFibersImpl(returnFiber, currentFirstChild, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return reconcileChildFibersImpl(returnFiber, currentFirstChild, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return "string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild ? (newChild = "" + newChild, null !== currentFirstChild && 6 === currentFirstChild.tag ? (deleteRemainingChildren(returnFiber, currentFirstChild.sibling), lanes = useFiber(currentFirstChild, newChild), lanes.return = returnFiber, returnFiber = lanes) : (deleteRemainingChildren(returnFiber, currentFirstChild), lanes = createFiberFromText(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes), placeSingleChild(returnFiber)) : deleteRemainingChildren(returnFiber, currentFirstChild);
		}
		return function(returnFiber, currentFirstChild, newChild, lanes) {
			try {
				thenableIndexCounter$1 = 0;
				var firstChildFiber = reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
				thenableState$1 = null;
				return firstChildFiber;
			} catch (x) {
				if (x === SuspenseException || x === SuspenseActionException) throw x;
				var fiber = createFiberImplClass(29, x, null, returnFiber.mode);
				fiber.lanes = lanes;
				fiber.return = returnFiber;
				return fiber;
			}
		};
	}
	var reconcileChildFibers = createChildReconciler(!0), mountChildFibers = createChildReconciler(!1), hasForceUpdate = !1;
	function initializeUpdateQueue(fiber) {
		fiber.updateQueue = {
			baseState: fiber.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function cloneUpdateQueue(current, workInProgress) {
		current = current.updateQueue;
		workInProgress.updateQueue === current && (workInProgress.updateQueue = {
			baseState: current.baseState,
			firstBaseUpdate: current.firstBaseUpdate,
			lastBaseUpdate: current.lastBaseUpdate,
			shared: current.shared,
			callbacks: null
		});
	}
	function createUpdate(lane) {
		return {
			lane,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function enqueueUpdate(fiber, update, lane) {
		var updateQueue = fiber.updateQueue;
		if (null === updateQueue) return null;
		updateQueue = updateQueue.shared;
		if (0 !== (executionContext & 2)) {
			var pending = updateQueue.pending;
			null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
			updateQueue.pending = update;
			update = getRootForUpdatedFiber(fiber);
			markUpdateLaneFromFiberToRoot(fiber, null, lane);
			return update;
		}
		enqueueUpdate$1(fiber, updateQueue, update, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function entangleTransitions(root, fiber, lane) {
		fiber = fiber.updateQueue;
		if (null !== fiber && (fiber = fiber.shared, 0 !== (lane & 4194048))) {
			var queueLanes = fiber.lanes;
			queueLanes &= root.pendingLanes;
			lane |= queueLanes;
			fiber.lanes = lane;
			markRootEntangled(root, lane);
		}
	}
	function enqueueCapturedUpdate(workInProgress, capturedUpdate) {
		var queue = workInProgress.updateQueue, current = workInProgress.alternate;
		if (null !== current && (current = current.updateQueue, queue === current)) {
			var newFirst = null, newLast = null;
			queue = queue.firstBaseUpdate;
			if (null !== queue) {
				do {
					var clone = {
						lane: queue.lane,
						tag: queue.tag,
						payload: queue.payload,
						callback: null,
						next: null
					};
					null === newLast ? newFirst = newLast = clone : newLast = newLast.next = clone;
					queue = queue.next;
				} while (null !== queue);
				null === newLast ? newFirst = newLast = capturedUpdate : newLast = newLast.next = capturedUpdate;
			} else newFirst = newLast = capturedUpdate;
			queue = {
				baseState: current.baseState,
				firstBaseUpdate: newFirst,
				lastBaseUpdate: newLast,
				shared: current.shared,
				callbacks: current.callbacks
			};
			workInProgress.updateQueue = queue;
			return;
		}
		workInProgress = queue.lastBaseUpdate;
		null === workInProgress ? queue.firstBaseUpdate = capturedUpdate : workInProgress.next = capturedUpdate;
		queue.lastBaseUpdate = capturedUpdate;
	}
	var didReadFromEntangledAsyncAction = !1;
	function suspendIfUpdateReadFromEntangledAsyncAction() {
		if (didReadFromEntangledAsyncAction) {
			var entangledActionThenable = currentEntangledActionThenable;
			if (null !== entangledActionThenable) throw entangledActionThenable;
		}
	}
	function processUpdateQueue(workInProgress$jscomp$0, props, instance$jscomp$0, renderLanes) {
		didReadFromEntangledAsyncAction = !1;
		var queue = workInProgress$jscomp$0.updateQueue;
		hasForceUpdate = !1;
		var firstBaseUpdate = queue.firstBaseUpdate, lastBaseUpdate = queue.lastBaseUpdate, pendingQueue = queue.shared.pending;
		if (null !== pendingQueue) {
			queue.shared.pending = null;
			var lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
			lastPendingUpdate.next = null;
			null === lastBaseUpdate ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate;
			lastBaseUpdate = lastPendingUpdate;
			var current = workInProgress$jscomp$0.alternate;
			null !== current && (current = current.updateQueue, pendingQueue = current.lastBaseUpdate, pendingQueue !== lastBaseUpdate && (null === pendingQueue ? current.firstBaseUpdate = firstPendingUpdate : pendingQueue.next = firstPendingUpdate, current.lastBaseUpdate = lastPendingUpdate));
		}
		if (null !== firstBaseUpdate) {
			var newState = queue.baseState;
			lastBaseUpdate = 0;
			current = firstPendingUpdate = lastPendingUpdate = null;
			pendingQueue = firstBaseUpdate;
			do {
				var updateLane = pendingQueue.lane & -536870913, isHiddenUpdate = updateLane !== pendingQueue.lane;
				if (isHiddenUpdate ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
					0 !== updateLane && updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction = !0);
					null !== current && (current = current.next = {
						lane: 0,
						tag: pendingQueue.tag,
						payload: pendingQueue.payload,
						callback: null,
						next: null
					});
					a: {
						var workInProgress = workInProgress$jscomp$0, update = pendingQueue;
						updateLane = props;
						var instance = instance$jscomp$0;
						switch (update.tag) {
							case 1:
								workInProgress = update.payload;
								if ("function" === typeof workInProgress) {
									newState = workInProgress.call(instance, newState, updateLane);
									break a;
								}
								newState = workInProgress;
								break a;
							case 3: workInProgress.flags = workInProgress.flags & -65537 | 128;
							case 0:
								workInProgress = update.payload;
								updateLane = "function" === typeof workInProgress ? workInProgress.call(instance, newState, updateLane) : workInProgress;
								if (null === updateLane || void 0 === updateLane) break a;
								newState = assign({}, newState, updateLane);
								break a;
							case 2: hasForceUpdate = !0;
						}
					}
					updateLane = pendingQueue.callback;
					null !== updateLane && (workInProgress$jscomp$0.flags |= 64, isHiddenUpdate && (workInProgress$jscomp$0.flags |= 8192), isHiddenUpdate = queue.callbacks, null === isHiddenUpdate ? queue.callbacks = [updateLane] : isHiddenUpdate.push(updateLane));
				} else isHiddenUpdate = {
					lane: updateLane,
					tag: pendingQueue.tag,
					payload: pendingQueue.payload,
					callback: pendingQueue.callback,
					next: null
				}, null === current ? (firstPendingUpdate = current = isHiddenUpdate, lastPendingUpdate = newState) : current = current.next = isHiddenUpdate, lastBaseUpdate |= updateLane;
				pendingQueue = pendingQueue.next;
				if (null === pendingQueue) if (pendingQueue = queue.shared.pending, null === pendingQueue) break;
				else isHiddenUpdate = pendingQueue, pendingQueue = isHiddenUpdate.next, isHiddenUpdate.next = null, queue.lastBaseUpdate = isHiddenUpdate, queue.shared.pending = null;
			} while (1);
			null === current && (lastPendingUpdate = newState);
			queue.baseState = lastPendingUpdate;
			queue.firstBaseUpdate = firstPendingUpdate;
			queue.lastBaseUpdate = current;
			null === firstBaseUpdate && (queue.shared.lanes = 0);
			workInProgressRootSkippedLanes |= lastBaseUpdate;
			workInProgress$jscomp$0.lanes = lastBaseUpdate;
			workInProgress$jscomp$0.memoizedState = newState;
		}
	}
	function callCallback(callback, context) {
		if ("function" !== typeof callback) throw Error(formatProdErrorMessage(191, callback));
		callback.call(context);
	}
	function commitCallbacks(updateQueue, context) {
		var callbacks = updateQueue.callbacks;
		if (null !== callbacks) for (updateQueue.callbacks = null, updateQueue = 0; updateQueue < callbacks.length; updateQueue++) callCallback(callbacks[updateQueue], context);
	}
	var currentTreeHiddenStackCursor = createCursor(null), prevEntangledRenderLanesCursor = createCursor(0);
	function pushHiddenContext(fiber, context) {
		fiber = entangledRenderLanes;
		push(prevEntangledRenderLanesCursor, fiber);
		push(currentTreeHiddenStackCursor, context);
		entangledRenderLanes = fiber | context.baseLanes;
	}
	function reuseHiddenContextOnStack() {
		push(prevEntangledRenderLanesCursor, entangledRenderLanes);
		push(currentTreeHiddenStackCursor, currentTreeHiddenStackCursor.current);
	}
	function popHiddenContext() {
		entangledRenderLanes = prevEntangledRenderLanesCursor.current;
		pop(currentTreeHiddenStackCursor);
		pop(prevEntangledRenderLanesCursor);
	}
	var suspenseHandlerStackCursor = createCursor(null), shellBoundary = null;
	function pushPrimaryTreeSuspenseHandler(handler) {
		var current = handler.alternate;
		push(suspenseStackCursor, suspenseStackCursor.current & 1);
		push(suspenseHandlerStackCursor, handler);
		null === shellBoundary && (null === current || null !== currentTreeHiddenStackCursor.current ? shellBoundary = handler : null !== current.memoizedState && (shellBoundary = handler));
	}
	function pushDehydratedActivitySuspenseHandler(fiber) {
		push(suspenseStackCursor, suspenseStackCursor.current);
		push(suspenseHandlerStackCursor, fiber);
		null === shellBoundary && (shellBoundary = fiber);
	}
	function pushOffscreenSuspenseHandler(fiber) {
		22 === fiber.tag ? (push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, fiber), null === shellBoundary && (shellBoundary = fiber)) : reuseSuspenseHandlerOnStack();
	}
	function reuseSuspenseHandlerOnStack() {
		push(suspenseStackCursor, suspenseStackCursor.current);
		push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
	}
	function popSuspenseHandler(fiber) {
		pop(suspenseHandlerStackCursor);
		shellBoundary === fiber && (shellBoundary = null);
		pop(suspenseStackCursor);
	}
	var suspenseStackCursor = createCursor(0);
	function pushSuspenseListContext(fiber, newContext) {
		push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
		push(suspenseStackCursor, newContext);
	}
	function popSuspenseListContext(fiber) {
		pop(suspenseStackCursor);
		pop(suspenseHandlerStackCursor);
		shellBoundary === fiber && (shellBoundary = null);
	}
	function findFirstSuspended(row) {
		for (var node = row; null !== node;) {
			if (13 === node.tag) {
				var state = node.memoizedState;
				if (null !== state && (state = state.dehydrated, null === state || isSuspenseInstancePending(state) || isSuspenseInstanceFallback(state))) return node;
			} else if (19 === node.tag && "independent" !== node.memoizedProps.revealOrder) {
				if (0 !== (node.flags & 128)) return node;
			} else if (null !== node.child) {
				node.child.return = node;
				node = node.child;
				continue;
			}
			if (node === row) break;
			for (; null === node.sibling;) {
				if (null === node.return || node.return === row) return null;
				node = node.return;
			}
			node.sibling.return = node.return;
			node = node.sibling;
		}
		return null;
	}
	var renderLanes = 0, currentlyRenderingFiber = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdate = !1, didScheduleRenderPhaseUpdateDuringThisPass = !1, shouldDoubleInvokeUserFnsInHooksDEV = !1, localIdCounter = 0, thenableIndexCounter = 0, thenableState = null, globalClientIdCounter = 0;
	function throwInvalidHookError() {
		throw Error(formatProdErrorMessage(321));
	}
	function areHookInputsEqual(nextDeps, prevDeps) {
		if (null === prevDeps) return !1;
		for (var i = 0; i < prevDeps.length && i < nextDeps.length; i++) if (!objectIs(nextDeps[i], prevDeps[i])) return !1;
		return !0;
	}
	function renderWithHooks(current, workInProgress, Component, props, secondArg, nextRenderLanes) {
		renderLanes = nextRenderLanes;
		currentlyRenderingFiber = workInProgress;
		workInProgress.memoizedState = null;
		workInProgress.updateQueue = null;
		workInProgress.lanes = 0;
		ReactSharedInternals.H = null === current || null === current.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
		shouldDoubleInvokeUserFnsInHooksDEV = !1;
		nextRenderLanes = Component(props, secondArg);
		shouldDoubleInvokeUserFnsInHooksDEV = !1;
		didScheduleRenderPhaseUpdateDuringThisPass && (nextRenderLanes = renderWithHooksAgain(workInProgress, Component, props, secondArg));
		finishRenderingHooks(current);
		return nextRenderLanes;
	}
	function finishRenderingHooks(current) {
		ReactSharedInternals.H = ContextOnlyDispatcher;
		var didRenderTooFewHooks = null !== currentHook && null !== currentHook.next;
		renderLanes = 0;
		workInProgressHook = currentHook = currentlyRenderingFiber = null;
		didScheduleRenderPhaseUpdate = !1;
		thenableIndexCounter = 0;
		thenableState = null;
		if (didRenderTooFewHooks) throw Error(formatProdErrorMessage(300));
		null === current || didReceiveUpdate || (current = current.dependencies, null !== current && checkIfContextChanged(current) && (didReceiveUpdate = !0));
	}
	function renderWithHooksAgain(workInProgress, Component, props, secondArg) {
		currentlyRenderingFiber = workInProgress;
		var numberOfReRenders = 0;
		do {
			didScheduleRenderPhaseUpdateDuringThisPass && (thenableState = null);
			thenableIndexCounter = 0;
			didScheduleRenderPhaseUpdateDuringThisPass = !1;
			if (25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
			numberOfReRenders += 1;
			workInProgressHook = currentHook = null;
			if (null != workInProgress.updateQueue) {
				var children = workInProgress.updateQueue;
				children.lastEffect = null;
				children.events = null;
				children.stores = null;
				null != children.memoCache && (children.memoCache.index = 0);
			}
			ReactSharedInternals.H = HooksDispatcherOnRerender;
			children = Component(props, secondArg);
		} while (didScheduleRenderPhaseUpdateDuringThisPass);
		return children;
	}
	function TransitionAwareHostComponent() {
		var dispatcher = ReactSharedInternals.H, maybeThenable = dispatcher.useState()[0];
		maybeThenable = "function" === typeof maybeThenable.then ? useThenable(maybeThenable) : maybeThenable;
		dispatcher = dispatcher.useState()[0];
		(null !== currentHook ? currentHook.memoizedState : null) !== dispatcher && (currentlyRenderingFiber.flags |= 1024);
		return maybeThenable;
	}
	function checkDidRenderIdHook() {
		var didRenderIdHook = 0 !== localIdCounter;
		localIdCounter = 0;
		return didRenderIdHook;
	}
	function bailoutHooks(current, workInProgress, lanes) {
		workInProgress.updateQueue = current.updateQueue;
		workInProgress.flags &= -2053;
		current.lanes &= ~lanes;
	}
	function resetHooksOnUnwind(workInProgress) {
		if (didScheduleRenderPhaseUpdate) {
			for (workInProgress = workInProgress.memoizedState; null !== workInProgress;) {
				var queue = workInProgress.queue;
				null !== queue && (queue.pending = null);
				workInProgress = workInProgress.next;
			}
			didScheduleRenderPhaseUpdate = !1;
		}
		renderLanes = 0;
		workInProgressHook = currentHook = currentlyRenderingFiber = null;
		didScheduleRenderPhaseUpdateDuringThisPass = !1;
		thenableIndexCounter = localIdCounter = 0;
		thenableState = null;
	}
	function mountWorkInProgressHook() {
		var hook = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook;
		return workInProgressHook;
	}
	function updateWorkInProgressHook() {
		if (null === currentHook) {
			var nextCurrentHook = currentlyRenderingFiber.alternate;
			nextCurrentHook = null !== nextCurrentHook ? nextCurrentHook.memoizedState : null;
		} else nextCurrentHook = currentHook.next;
		var nextWorkInProgressHook = null === workInProgressHook ? currentlyRenderingFiber.memoizedState : workInProgressHook.next;
		if (null !== nextWorkInProgressHook) workInProgressHook = nextWorkInProgressHook, currentHook = nextCurrentHook;
		else {
			if (null === nextCurrentHook) {
				if (null === currentlyRenderingFiber.alternate) throw Error(formatProdErrorMessage(467));
				throw Error(formatProdErrorMessage(310));
			}
			currentHook = nextCurrentHook;
			nextCurrentHook = {
				memoizedState: currentHook.memoizedState,
				baseState: currentHook.baseState,
				baseQueue: currentHook.baseQueue,
				queue: currentHook.queue,
				next: null
			};
			null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = nextCurrentHook : workInProgressHook = workInProgressHook.next = nextCurrentHook;
		}
		return workInProgressHook;
	}
	function createFunctionComponentUpdateQueue() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function useThenable(thenable) {
		var index = thenableIndexCounter;
		thenableIndexCounter += 1;
		null === thenableState && (thenableState = []);
		thenable = trackUsedThenable(thenableState, thenable, index);
		index = currentlyRenderingFiber;
		null === (null === workInProgressHook ? index.memoizedState : workInProgressHook.next) && (index = index.alternate, ReactSharedInternals.H = null === index || null === index.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate);
		return thenable;
	}
	function use(usable) {
		if (null !== usable && "object" === typeof usable) {
			if ("function" === typeof usable.then) return useThenable(usable);
			if (usable.$$typeof === REACT_RECOVERABLE_TYPE) return;
			if (usable.$$typeof === REACT_CONTEXT_TYPE) return readContext(usable);
		}
		throw Error(formatProdErrorMessage(438, String(usable)));
	}
	function useMemoCache(size) {
		var memoCache = null, updateQueue = currentlyRenderingFiber.updateQueue;
		null !== updateQueue && (memoCache = updateQueue.memoCache);
		if (null == memoCache) {
			var current = currentlyRenderingFiber.alternate;
			null !== current && (current = current.updateQueue, null !== current && (current = current.memoCache, null != current && (memoCache = {
				data: current.data.map(function(array) {
					return array.slice();
				}),
				index: 0
			})));
		}
		memoCache ??= {
			data: [],
			index: 0
		};
		null === updateQueue && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = updateQueue);
		updateQueue.memoCache = memoCache;
		updateQueue = memoCache.data[memoCache.index];
		if (void 0 === updateQueue) for (updateQueue = memoCache.data[memoCache.index] = Array(size), current = 0; current < size; current++) updateQueue[current] = REACT_MEMO_CACHE_SENTINEL;
		memoCache.index++;
		return updateQueue;
	}
	function basicStateReducer(state, action) {
		return "function" === typeof action ? action(state) : action;
	}
	function updateReducer(reducer) {
		return updateReducerImpl(updateWorkInProgressHook(), currentHook, reducer);
	}
	function updateReducerImpl(hook, current, reducer) {
		var queue = hook.queue;
		if (null === queue) throw Error(formatProdErrorMessage(311));
		queue.lastRenderedReducer = reducer;
		var baseQueue = hook.baseQueue, pendingQueue = queue.pending;
		if (null !== pendingQueue) {
			if (null !== baseQueue) {
				var baseFirst = baseQueue.next;
				baseQueue.next = pendingQueue.next;
				pendingQueue.next = baseFirst;
			}
			current.baseQueue = baseQueue = pendingQueue;
			queue.pending = null;
		}
		pendingQueue = hook.baseState;
		if (null === baseQueue) hook.memoizedState = pendingQueue;
		else {
			current = baseQueue.next;
			var newBaseQueueFirst = baseFirst = null, newBaseQueueLast = null, update = current, didReadFromEntangledAsyncAction$64 = !1;
			do {
				var updateLane = update.lane & -536870913;
				if (updateLane !== update.lane ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
					var revertLane = update.revertLane;
					if (0 === revertLane) null !== newBaseQueueLast && (newBaseQueueLast = newBaseQueueLast.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: update.action,
						hasEagerState: update.hasEagerState,
						eagerState: update.eagerState,
						next: null
					}), updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = !0);
					else if ((renderLanes & revertLane) === revertLane) {
						update = update.next;
						revertLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = !0);
						continue;
					} else updateLane = {
						lane: 0,
						revertLane: update.revertLane,
						gesture: null,
						action: update.action,
						hasEagerState: update.hasEagerState,
						eagerState: update.eagerState,
						next: null
					}, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = updateLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = updateLane, currentlyRenderingFiber.lanes |= revertLane, workInProgressRootSkippedLanes |= revertLane;
					updateLane = update.action;
					shouldDoubleInvokeUserFnsInHooksDEV && reducer(pendingQueue, updateLane);
					pendingQueue = update.hasEagerState ? update.eagerState : reducer(pendingQueue, updateLane);
				} else revertLane = {
					lane: updateLane,
					revertLane: update.revertLane,
					gesture: update.gesture,
					action: update.action,
					hasEagerState: update.hasEagerState,
					eagerState: update.eagerState,
					next: null
				}, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = revertLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = revertLane, currentlyRenderingFiber.lanes |= updateLane, workInProgressRootSkippedLanes |= updateLane;
				update = update.next;
			} while (null !== update && update !== current);
			null === newBaseQueueLast ? baseFirst = pendingQueue : newBaseQueueLast.next = newBaseQueueFirst;
			if (!objectIs(pendingQueue, hook.memoizedState) && (didReceiveUpdate = !0, didReadFromEntangledAsyncAction$64 && (reducer = currentEntangledActionThenable, null !== reducer))) throw reducer;
			hook.memoizedState = pendingQueue;
			hook.baseState = baseFirst;
			hook.baseQueue = newBaseQueueLast;
			queue.lastRenderedState = pendingQueue;
		}
		null === baseQueue && (queue.lanes = 0);
		return [hook.memoizedState, queue.dispatch];
	}
	function rerenderReducer(reducer) {
		var hook = updateWorkInProgressHook(), queue = hook.queue;
		if (null === queue) throw Error(formatProdErrorMessage(311));
		queue.lastRenderedReducer = reducer;
		var dispatch = queue.dispatch, lastRenderPhaseUpdate = queue.pending, newState = hook.memoizedState;
		if (null !== lastRenderPhaseUpdate) {
			queue.pending = null;
			var update = lastRenderPhaseUpdate = lastRenderPhaseUpdate.next;
			do
				newState = reducer(newState, update.action), update = update.next;
			while (update !== lastRenderPhaseUpdate);
			objectIs(newState, hook.memoizedState) || (didReceiveUpdate = !0);
			hook.memoizedState = newState;
			null === hook.baseQueue && (hook.baseState = newState);
			queue.lastRenderedState = newState;
		}
		return [newState, dispatch];
	}
	function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
		var fiber = currentlyRenderingFiber, hook = updateWorkInProgressHook(), isHydrating$jscomp$0 = isHydrating;
		if (isHydrating$jscomp$0) {
			if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
			getServerSnapshot = getServerSnapshot();
		} else getServerSnapshot = getSnapshot();
		var snapshotChanged = !objectIs((currentHook || hook).memoizedState, getServerSnapshot);
		snapshotChanged && (hook.memoizedState = getServerSnapshot, didReceiveUpdate = !0);
		hook = hook.queue;
		updateEffect(subscribeToStore.bind(null, fiber, hook, subscribe), [subscribe]);
		subscribe = hook.getSnapshot !== getSnapshot || snapshotChanged || null !== workInProgressHook && 0 !== (workInProgressHook.memoizedState.tag & 1);
		pushSimpleEffect(subscribe ? 9 : 8, { destroy: void 0 }, updateStoreInstance.bind(null, fiber, hook, getServerSnapshot, getSnapshot), null);
		if (subscribe) {
			fiber.flags |= 2048;
			if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
			isHydrating$jscomp$0 || 0 !== (renderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
		}
		return getServerSnapshot;
	}
	function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
		fiber.flags |= 16384;
		fiber = {
			getSnapshot,
			value: renderedSnapshot
		};
		getSnapshot = currentlyRenderingFiber.updateQueue;
		null === getSnapshot ? (getSnapshot = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = getSnapshot, getSnapshot.stores = [fiber]) : (renderedSnapshot = getSnapshot.stores, null === renderedSnapshot ? getSnapshot.stores = [fiber] : renderedSnapshot.push(fiber));
	}
	function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
		inst.value = nextSnapshot;
		inst.getSnapshot = getSnapshot;
		checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
	}
	function subscribeToStore(fiber, inst, subscribe) {
		return subscribe(function() {
			checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
		});
	}
	function checkIfSnapshotChanged(inst) {
		var latestGetSnapshot = inst.getSnapshot;
		inst = inst.value;
		try {
			var nextValue = latestGetSnapshot();
			return !objectIs(inst, nextValue);
		} catch (error) {
			return !0;
		}
	}
	function forceStoreRerender(fiber) {
		var root = enqueueConcurrentRenderForLane(fiber, 2);
		null !== root && scheduleUpdateOnFiber(root, fiber, 2);
	}
	function mountStateImpl(initialState) {
		var hook = mountWorkInProgressHook();
		if ("function" === typeof initialState) {
			var initialStateInitializer = initialState;
			initialState = initialStateInitializer();
			if (shouldDoubleInvokeUserFnsInHooksDEV) {
				setIsStrictModeForDevtools(!0);
				try {
					initialStateInitializer();
				} finally {
					setIsStrictModeForDevtools(!1);
				}
			}
		}
		hook.memoizedState = hook.baseState = initialState;
		hook.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: basicStateReducer,
			lastRenderedState: initialState
		};
		return hook;
	}
	function updateOptimisticImpl(hook, current, passthrough, reducer) {
		hook.baseState = passthrough;
		return updateReducerImpl(hook, currentHook, "function" === typeof reducer ? reducer : basicStateReducer);
	}
	function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
		if (isRenderPhaseUpdate(fiber)) throw Error(formatProdErrorMessage(485));
		fiber = actionQueue.action;
		if (null !== fiber) {
			var actionNode = {
				payload,
				action: fiber,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(listener) {
					actionNode.listeners.push(listener);
				}
			};
			null !== ReactSharedInternals.T ? setPendingState(!0) : actionNode.isTransition = !1;
			setState(actionNode);
			setPendingState = actionQueue.pending;
			null === setPendingState ? (actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode)) : (actionNode.next = setPendingState.next, actionQueue.pending = setPendingState.next = actionNode);
		}
	}
	function runActionStateAction(actionQueue, node) {
		var action = node.action, payload = node.payload, prevState = actionQueue.state;
		if (node.isTransition) {
			var prevTransition = ReactSharedInternals.T, currentTransition = {};
			currentTransition.types = null !== prevTransition ? prevTransition.types : null;
			ReactSharedInternals.T = currentTransition;
			try {
				var returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternals.S;
				null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
				handleActionReturnValue(actionQueue, node, returnValue);
			} catch (error) {
				onActionError(actionQueue, node, error);
			} finally {
				null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
			}
		} else try {
			prevTransition = action(prevState, payload), handleActionReturnValue(actionQueue, node, prevTransition);
		} catch (error$70) {
			onActionError(actionQueue, node, error$70);
		}
	}
	function handleActionReturnValue(actionQueue, node, returnValue) {
		null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then ? returnValue.then(function(nextState) {
			onActionSuccess(actionQueue, node, nextState);
		}, function(error) {
			return onActionError(actionQueue, node, error);
		}) : onActionSuccess(actionQueue, node, returnValue);
	}
	function onActionSuccess(actionQueue, actionNode, nextState) {
		actionNode.status = "fulfilled";
		actionNode.value = nextState;
		notifyActionListeners(actionNode);
		actionQueue.state = nextState;
		actionNode = actionQueue.pending;
		null !== actionNode && (nextState = actionNode.next, nextState === actionNode ? actionQueue.pending = null : (nextState = nextState.next, actionNode.next = nextState, runActionStateAction(actionQueue, nextState)));
	}
	function onActionError(actionQueue, actionNode, error) {
		var last = actionQueue.pending;
		actionQueue.pending = null;
		if (null !== last) {
			last = last.next;
			do
				actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
			while (actionNode !== last);
		}
		actionQueue.action = null;
	}
	function notifyActionListeners(actionNode) {
		actionNode = actionNode.listeners;
		for (var i = 0; i < actionNode.length; i++) (0, actionNode[i])();
	}
	function actionStateReducer(oldState, newState) {
		return newState;
	}
	function mountActionState(action, initialStateProp) {
		if (isHydrating) {
			var ssrFormState = workInProgressRoot.formState;
			if (null !== ssrFormState) {
				a: {
					var JSCompiler_inline_result = currentlyRenderingFiber;
					if (isHydrating) {
						if (nextHydratableInstance) {
							b: {
								var JSCompiler_inline_result$jscomp$0 = nextHydratableInstance;
								for (var inRootOrSingleton = rootOrSingletonContext; 8 !== JSCompiler_inline_result$jscomp$0.nodeType;) {
									if (!inRootOrSingleton) {
										JSCompiler_inline_result$jscomp$0 = null;
										break b;
									}
									JSCompiler_inline_result$jscomp$0 = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
									if (null === JSCompiler_inline_result$jscomp$0) {
										JSCompiler_inline_result$jscomp$0 = null;
										break b;
									}
								}
								inRootOrSingleton = JSCompiler_inline_result$jscomp$0.data;
								JSCompiler_inline_result$jscomp$0 = "F!" === inRootOrSingleton || "F" === inRootOrSingleton ? JSCompiler_inline_result$jscomp$0 : null;
							}
							if (JSCompiler_inline_result$jscomp$0) {
								nextHydratableInstance = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
								JSCompiler_inline_result = "F!" === JSCompiler_inline_result$jscomp$0.data;
								break a;
							}
						}
						throwOnHydrationMismatch(JSCompiler_inline_result);
					}
					JSCompiler_inline_result = !1;
				}
				JSCompiler_inline_result && (initialStateProp = ssrFormState[0]);
			}
		}
		ssrFormState = mountWorkInProgressHook();
		ssrFormState.memoizedState = ssrFormState.baseState = initialStateProp;
		JSCompiler_inline_result = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: actionStateReducer,
			lastRenderedState: initialStateProp
		};
		ssrFormState.queue = JSCompiler_inline_result;
		ssrFormState = dispatchSetState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result);
		JSCompiler_inline_result.dispatch = ssrFormState;
		JSCompiler_inline_result = mountStateImpl(!1);
		inRootOrSingleton = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, !1, JSCompiler_inline_result.queue);
		JSCompiler_inline_result = mountWorkInProgressHook();
		JSCompiler_inline_result$jscomp$0 = {
			state: initialStateProp,
			dispatch: null,
			action,
			pending: null
		};
		JSCompiler_inline_result.queue = JSCompiler_inline_result$jscomp$0;
		ssrFormState = dispatchActionState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result$jscomp$0, inRootOrSingleton, ssrFormState);
		JSCompiler_inline_result$jscomp$0.dispatch = ssrFormState;
		JSCompiler_inline_result.memoizedState = action;
		return [
			initialStateProp,
			ssrFormState,
			!1
		];
	}
	function updateActionState(action) {
		return updateActionStateImpl(updateWorkInProgressHook(), currentHook, action);
	}
	function updateActionStateImpl(stateHook, currentStateHook, action) {
		currentStateHook = updateReducerImpl(stateHook, currentStateHook, actionStateReducer)[0];
		stateHook = updateReducer(basicStateReducer)[0];
		if ("object" === typeof currentStateHook && null !== currentStateHook && "function" === typeof currentStateHook.then) try {
			var state = useThenable(currentStateHook);
		} catch (x) {
			if (x === SuspenseException) throw SuspenseActionException;
			throw x;
		}
		else state = currentStateHook;
		currentStateHook = updateWorkInProgressHook();
		var actionQueue = currentStateHook.queue, dispatch = actionQueue.dispatch;
		action !== currentStateHook.memoizedState && (currentlyRenderingFiber.flags |= 2048, pushSimpleEffect(9, { destroy: void 0 }, actionStateActionEffect.bind(null, actionQueue, action), null));
		return [
			state,
			dispatch,
			stateHook
		];
	}
	function actionStateActionEffect(actionQueue, action) {
		actionQueue.action = action;
	}
	function rerenderActionState(action) {
		var stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
		if (null !== currentStateHook) return updateActionStateImpl(stateHook, currentStateHook, action);
		updateWorkInProgressHook();
		stateHook = stateHook.memoizedState;
		currentStateHook = updateWorkInProgressHook();
		var dispatch = currentStateHook.queue.dispatch;
		currentStateHook.memoizedState = action;
		return [
			stateHook,
			dispatch,
			!1
		];
	}
	function pushSimpleEffect(tag, inst, create, deps) {
		tag = {
			tag,
			create,
			deps,
			inst,
			next: null
		};
		inst = currentlyRenderingFiber.updateQueue;
		null === inst && (inst = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = inst);
		create = inst.lastEffect;
		null === create ? inst.lastEffect = tag.next = tag : (deps = create.next, create.next = tag, tag.next = deps, inst.lastEffect = tag);
		return tag;
	}
	function updateRef() {
		return updateWorkInProgressHook().memoizedState;
	}
	function mountEffectImpl(fiberFlags, hookFlags, create, deps) {
		var hook = mountWorkInProgressHook();
		currentlyRenderingFiber.flags |= fiberFlags;
		hook.memoizedState = pushSimpleEffect(1 | hookFlags, { destroy: void 0 }, create, void 0 === deps ? null : deps);
	}
	function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var inst = hook.memoizedState.inst;
		null !== currentHook && null !== deps && areHookInputsEqual(deps, currentHook.memoizedState.deps) ? hook.memoizedState = pushSimpleEffect(hookFlags, inst, create, deps) : (currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(1 | hookFlags, inst, create, deps));
	}
	function mountEffect(create, deps) {
		mountEffectImpl(8390656, 8, create, deps);
	}
	function updateEffect(create, deps) {
		updateEffectImpl(2048, 8, create, deps);
	}
	function useEffectEventImpl(payload) {
		currentlyRenderingFiber.flags |= 4;
		var componentUpdateQueue = currentlyRenderingFiber.updateQueue;
		if (null === componentUpdateQueue) componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = componentUpdateQueue, componentUpdateQueue.events = [payload];
		else {
			var events = componentUpdateQueue.events;
			null === events ? componentUpdateQueue.events = [payload] : events.push(payload);
		}
	}
	function updateEvent(callback) {
		var ref = updateWorkInProgressHook().memoizedState;
		useEffectEventImpl({
			ref,
			nextImpl: callback
		});
		return function() {
			if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
			return ref.impl.apply(void 0, arguments);
		};
	}
	function updateInsertionEffect(create, deps) {
		return updateEffectImpl(4, 2, create, deps);
	}
	function updateLayoutEffect(create, deps) {
		return updateEffectImpl(4, 4, create, deps);
	}
	function imperativeHandleEffect(create, ref) {
		if ("function" === typeof ref) {
			create = create();
			var refCleanup = ref(create);
			return function() {
				"function" === typeof refCleanup ? refCleanup() : ref(null);
			};
		}
		if (null !== ref && void 0 !== ref) return create = create(), ref.current = create, function() {
			ref.current = null;
		};
	}
	function updateImperativeHandle(ref, create, deps) {
		deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
		updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, create, ref), deps);
	}
	function mountDebugValue() {}
	function updateCallback(callback, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var prevState = hook.memoizedState;
		if (null !== deps && areHookInputsEqual(deps, prevState[1])) return prevState[0];
		hook.memoizedState = [callback, deps];
		return callback;
	}
	function updateMemo(nextCreate, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var prevState = hook.memoizedState;
		if (null !== deps && areHookInputsEqual(deps, prevState[1])) return prevState[0];
		prevState = nextCreate();
		if (shouldDoubleInvokeUserFnsInHooksDEV) {
			setIsStrictModeForDevtools(!0);
			try {
				nextCreate();
			} finally {
				setIsStrictModeForDevtools(!1);
			}
		}
		hook.memoizedState = [prevState, deps];
		return prevState;
	}
	function mountDeferredValueImpl(hook, value, initialValue) {
		if (void 0 === initialValue || 0 !== (renderLanes & 0x40000000) && 0 === (workInProgressRootRenderLanes & 261930)) return hook.memoizedState = value;
		hook.memoizedState = initialValue;
		hook = requestDeferredLane();
		currentlyRenderingFiber.lanes |= hook;
		workInProgressRootSkippedLanes |= hook;
		return initialValue;
	}
	function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
		if (objectIs(value, prevValue)) return value;
		if (null !== currentTreeHiddenStackCursor.current) return hook = mountDeferredValueImpl(hook, value, initialValue), objectIs(hook, prevValue) || (didReceiveUpdate = !0), hook;
		if (0 === (renderLanes & 106) || 0 !== (renderLanes & 0x40000000) && 0 === (workInProgressRootRenderLanes & 261930)) return didReceiveUpdate = !0, hook.memoizedState = value;
		hook = requestDeferredLane();
		currentlyRenderingFiber.lanes |= hook;
		workInProgressRootSkippedLanes |= hook;
		return prevValue;
	}
	function startTransition(fiber, queue, pendingState, finishedState, callback) {
		var previousPriority = ReactDOMSharedInternals.p;
		ReactDOMSharedInternals.p = 0 !== previousPriority && 8 > previousPriority ? previousPriority : 8;
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		dispatchOptimisticSetState(fiber, !1, queue, pendingState);
		try {
			var returnValue = callback(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			if (null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then) dispatchSetStateInternal(fiber, queue, chainThenableValue(returnValue, finishedState), requestUpdateLane(fiber));
			else dispatchSetStateInternal(fiber, queue, finishedState, requestUpdateLane(fiber));
		} catch (error) {
			dispatchSetStateInternal(fiber, queue, {
				then: function() {},
				status: "rejected",
				reason: error
			}, requestUpdateLane());
		} finally {
			ReactDOMSharedInternals.p = previousPriority, null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function noop() {}
	function startHostTransition(formFiber, pendingState, action, formData) {
		if (5 !== formFiber.tag) throw Error(formatProdErrorMessage(476));
		startTransition(formFiber, ensureFormComponentIsStateful(formFiber).queue, pendingState, sharedNotPendingObject, null === action ? noop : function() {
			requestFormReset$1(formFiber);
			return action(formData);
		});
	}
	function ensureFormComponentIsStateful(formFiber) {
		var existingStateHook = formFiber.memoizedState;
		if (null !== existingStateHook) return existingStateHook;
		existingStateHook = {
			memoizedState: sharedNotPendingObject,
			baseState: sharedNotPendingObject,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: basicStateReducer,
				lastRenderedState: sharedNotPendingObject
			},
			next: null
		};
		var initialResetState = {};
		existingStateHook.next = {
			memoizedState: initialResetState,
			baseState: initialResetState,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: basicStateReducer,
				lastRenderedState: initialResetState
			},
			next: null
		};
		formFiber.memoizedState = existingStateHook;
		formFiber = formFiber.alternate;
		null !== formFiber && (formFiber.memoizedState = existingStateHook);
		return existingStateHook;
	}
	function requestFormReset$1(formFiber) {
		var stateHook = ensureFormComponentIsStateful(formFiber);
		null === stateHook.next && (stateHook = formFiber.alternate.memoizedState);
		dispatchSetStateInternal(formFiber, stateHook.next.queue, {}, requestUpdateLane());
	}
	function useHostTransitionStatus() {
		return readContext(HostTransitionContext);
	}
	function updateId() {
		return updateWorkInProgressHook().memoizedState;
	}
	function updateRefresh() {
		return updateWorkInProgressHook().memoizedState;
	}
	function refreshCache(fiber) {
		for (var provider = fiber.return; null !== provider;) {
			switch (provider.tag) {
				case 24:
				case 3:
					var lane = requestUpdateLane();
					fiber = createUpdate(lane);
					var root$73 = enqueueUpdate(provider, fiber, lane);
					null !== root$73 && (scheduleUpdateOnFiber(root$73, provider, lane), entangleTransitions(root$73, provider, lane));
					provider = { cache: createCache() };
					fiber.payload = provider;
					return;
			}
			provider = provider.return;
		}
	}
	function dispatchReducerAction(fiber, queue, action) {
		var lane = requestUpdateLane();
		action = {
			lane,
			revertLane: 0,
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		isRenderPhaseUpdate(fiber) ? enqueueRenderPhaseUpdate(queue, action) : (action = enqueueConcurrentHookUpdate(fiber, queue, action, lane), null !== action && (scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane)));
	}
	function dispatchSetState(fiber, queue, action) {
		dispatchSetStateInternal(fiber, queue, action, requestUpdateLane());
	}
	function dispatchSetStateInternal(fiber, queue, action, lane) {
		var update = {
			lane,
			revertLane: 0,
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (isRenderPhaseUpdate(fiber)) enqueueRenderPhaseUpdate(queue, update);
		else {
			var alternate = fiber.alternate;
			if (0 === fiber.lanes && (null === alternate || 0 === alternate.lanes) && (alternate = queue.lastRenderedReducer, null !== alternate)) try {
				var currentState = queue.lastRenderedState, eagerState = alternate(currentState, action);
				update.hasEagerState = !0;
				update.eagerState = eagerState;
				if (objectIs(eagerState, currentState)) return enqueueUpdate$1(fiber, queue, update, 0), null === workInProgressRoot && finishQueueingConcurrentUpdates(), !1;
			} catch (error) {}
			action = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
			if (null !== action) return scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane), !0;
		}
		return !1;
	}
	function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
		action = {
			lane: 2,
			revertLane: requestTransitionLane(),
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (isRenderPhaseUpdate(fiber)) {
			if (throwIfDuringRender) throw Error(formatProdErrorMessage(479));
		} else throwIfDuringRender = enqueueConcurrentHookUpdate(fiber, queue, action, 2), null !== throwIfDuringRender && scheduleUpdateOnFiber(throwIfDuringRender, fiber, 2);
	}
	function isRenderPhaseUpdate(fiber) {
		var alternate = fiber.alternate;
		return fiber === currentlyRenderingFiber || null !== alternate && alternate === currentlyRenderingFiber;
	}
	function enqueueRenderPhaseUpdate(queue, update) {
		didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = !0;
		var pending = queue.pending;
		null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
		queue.pending = update;
	}
	function entangleTransitionUpdate(root, queue, lane) {
		if (0 !== (lane & 4194048)) {
			var queueLanes = queue.lanes;
			queueLanes &= root.pendingLanes;
			lane |= queueLanes;
			queue.lanes = lane;
			markRootEntangled(root, lane);
		}
	}
	var ContextOnlyDispatcher = {
		readContext,
		use,
		useCallback: throwInvalidHookError,
		useContext: throwInvalidHookError,
		useEffect: throwInvalidHookError,
		useImperativeHandle: throwInvalidHookError,
		useLayoutEffect: throwInvalidHookError,
		useInsertionEffect: throwInvalidHookError,
		useMemo: throwInvalidHookError,
		useReducer: throwInvalidHookError,
		useRef: throwInvalidHookError,
		useState: throwInvalidHookError,
		useDebugValue: throwInvalidHookError,
		useDeferredValue: throwInvalidHookError,
		useTransition: throwInvalidHookError,
		useSyncExternalStore: throwInvalidHookError,
		useId: throwInvalidHookError,
		useHostTransitionStatus: throwInvalidHookError,
		useFormState: throwInvalidHookError,
		useActionState: throwInvalidHookError,
		useOptimistic: throwInvalidHookError,
		useMemoCache: throwInvalidHookError,
		useCacheRefresh: throwInvalidHookError,
		useEffectEvent: throwInvalidHookError
	}, HooksDispatcherOnMount = {
		readContext,
		use,
		useCallback: function(callback, deps) {
			mountWorkInProgressHook().memoizedState = [callback, void 0 === deps ? null : deps];
			return callback;
		},
		useContext: readContext,
		useEffect: mountEffect,
		useImperativeHandle: function(ref, create, deps) {
			deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
			mountEffectImpl(4194308, 4, imperativeHandleEffect.bind(null, create, ref), deps);
		},
		useLayoutEffect: function(create, deps) {
			return mountEffectImpl(4194308, 4, create, deps);
		},
		useInsertionEffect: function(create, deps) {
			mountEffectImpl(4, 2, create, deps);
		},
		useMemo: function(nextCreate, deps) {
			var hook = mountWorkInProgressHook();
			deps = void 0 === deps ? null : deps;
			var nextValue = nextCreate();
			if (shouldDoubleInvokeUserFnsInHooksDEV) {
				setIsStrictModeForDevtools(!0);
				try {
					nextCreate();
				} finally {
					setIsStrictModeForDevtools(!1);
				}
			}
			hook.memoizedState = [nextValue, deps];
			return nextValue;
		},
		useReducer: function(reducer, initialArg, init) {
			var hook = mountWorkInProgressHook();
			if (void 0 !== init) {
				var initialState = init(initialArg);
				if (shouldDoubleInvokeUserFnsInHooksDEV) {
					setIsStrictModeForDevtools(!0);
					try {
						init(initialArg);
					} finally {
						setIsStrictModeForDevtools(!1);
					}
				}
			} else initialState = initialArg;
			hook.memoizedState = hook.baseState = initialState;
			reducer = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: reducer,
				lastRenderedState: initialState
			};
			hook.queue = reducer;
			reducer = reducer.dispatch = dispatchReducerAction.bind(null, currentlyRenderingFiber, reducer);
			return [hook.memoizedState, reducer];
		},
		useRef: function(initialValue) {
			var hook = mountWorkInProgressHook();
			initialValue = { current: initialValue };
			return hook.memoizedState = initialValue;
		},
		useState: function(initialState) {
			initialState = mountStateImpl(initialState);
			var queue = initialState.queue, dispatch = dispatchSetState.bind(null, currentlyRenderingFiber, queue);
			queue.dispatch = dispatch;
			return [initialState.memoizedState, dispatch];
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			return mountDeferredValueImpl(mountWorkInProgressHook(), value, initialValue);
		},
		useTransition: function() {
			var stateHook = mountStateImpl(!1);
			stateHook = startTransition.bind(null, currentlyRenderingFiber, stateHook.queue, !0, !1);
			mountWorkInProgressHook().memoizedState = stateHook;
			return [!1, stateHook];
		},
		useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
			var fiber = currentlyRenderingFiber, hook = mountWorkInProgressHook();
			if (isHydrating) {
				if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
				getServerSnapshot = getServerSnapshot();
			} else {
				getServerSnapshot = getSnapshot();
				if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
				0 !== (workInProgressRootRenderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
			}
			hook.memoizedState = getServerSnapshot;
			var inst = {
				value: getServerSnapshot,
				getSnapshot
			};
			hook.queue = inst;
			mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [subscribe]);
			fiber.flags |= 2048;
			pushSimpleEffect(9, { destroy: void 0 }, updateStoreInstance.bind(null, fiber, inst, getServerSnapshot, getSnapshot), null);
			return getServerSnapshot;
		},
		useId: function() {
			var hook = mountWorkInProgressHook(), identifierPrefix = workInProgressRoot.identifierPrefix;
			if (isHydrating) {
				var JSCompiler_inline_result = treeContextOverflow;
				var idWithLeadingBit = treeContextId;
				JSCompiler_inline_result = (idWithLeadingBit & ~(1 << 32 - clz32(idWithLeadingBit) - 1)).toString(32) + JSCompiler_inline_result;
				identifierPrefix = "_" + identifierPrefix + "R_" + JSCompiler_inline_result;
				JSCompiler_inline_result = localIdCounter++;
				0 < JSCompiler_inline_result && (identifierPrefix += "H" + JSCompiler_inline_result.toString(32));
				identifierPrefix += "_";
			} else JSCompiler_inline_result = globalClientIdCounter++, identifierPrefix = "_" + identifierPrefix + "r_" + JSCompiler_inline_result.toString(32) + "_";
			return hook.memoizedState = identifierPrefix;
		},
		useHostTransitionStatus,
		useFormState: mountActionState,
		useActionState: mountActionState,
		useOptimistic: function(passthrough) {
			var hook = mountWorkInProgressHook();
			hook.memoizedState = hook.baseState = passthrough;
			var queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			hook.queue = queue;
			hook = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, !0, queue);
			queue.dispatch = hook;
			return [passthrough, hook];
		},
		useMemoCache,
		useCacheRefresh: function() {
			return mountWorkInProgressHook().memoizedState = refreshCache.bind(null, currentlyRenderingFiber);
		},
		useEffectEvent: function(callback) {
			var hook = mountWorkInProgressHook(), ref = { impl: callback };
			hook.memoizedState = ref;
			return function() {
				if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
				return ref.impl.apply(void 0, arguments);
			};
		}
	}, HooksDispatcherOnUpdate = {
		readContext,
		use,
		useCallback: updateCallback,
		useContext: readContext,
		useEffect: updateEffect,
		useImperativeHandle: updateImperativeHandle,
		useInsertionEffect: updateInsertionEffect,
		useLayoutEffect: updateLayoutEffect,
		useMemo: updateMemo,
		useReducer: updateReducer,
		useRef: updateRef,
		useState: function() {
			return updateReducer(basicStateReducer);
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			return updateDeferredValueImpl(updateWorkInProgressHook(), currentHook.memoizedState, value, initialValue);
		},
		useTransition: function() {
			var booleanOrThenable = updateReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
			return ["boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable), start];
		},
		useSyncExternalStore: updateSyncExternalStore,
		useId: updateId,
		useHostTransitionStatus,
		useFormState: updateActionState,
		useActionState: updateActionState,
		useOptimistic: function(passthrough, reducer) {
			return updateOptimisticImpl(updateWorkInProgressHook(), currentHook, passthrough, reducer);
		},
		useMemoCache,
		useCacheRefresh: updateRefresh,
		useEffectEvent: updateEvent
	}, HooksDispatcherOnRerender = {
		readContext,
		use,
		useCallback: updateCallback,
		useContext: readContext,
		useEffect: updateEffect,
		useImperativeHandle: updateImperativeHandle,
		useInsertionEffect: updateInsertionEffect,
		useLayoutEffect: updateLayoutEffect,
		useMemo: updateMemo,
		useReducer: rerenderReducer,
		useRef: updateRef,
		useState: function() {
			return rerenderReducer(basicStateReducer);
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			var hook = updateWorkInProgressHook();
			return null === currentHook ? mountDeferredValueImpl(hook, value, initialValue) : updateDeferredValueImpl(hook, currentHook.memoizedState, value, initialValue);
		},
		useTransition: function() {
			var booleanOrThenable = rerenderReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
			return ["boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable), start];
		},
		useSyncExternalStore: updateSyncExternalStore,
		useId: updateId,
		useHostTransitionStatus,
		useFormState: rerenderActionState,
		useActionState: rerenderActionState,
		useOptimistic: function(passthrough, reducer) {
			var hook = updateWorkInProgressHook();
			if (null !== currentHook) return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
			hook.baseState = passthrough;
			return [passthrough, hook.queue.dispatch];
		},
		useMemoCache,
		useCacheRefresh: updateRefresh,
		useEffectEvent: updateEvent
	};
	function applyDerivedStateFromProps(workInProgress, ctor, getDerivedStateFromProps, nextProps) {
		ctor = workInProgress.memoizedState;
		getDerivedStateFromProps = getDerivedStateFromProps(nextProps, ctor);
		getDerivedStateFromProps = null === getDerivedStateFromProps || void 0 === getDerivedStateFromProps ? ctor : assign({}, ctor, getDerivedStateFromProps);
		workInProgress.memoizedState = getDerivedStateFromProps;
		0 === workInProgress.lanes && (workInProgress.updateQueue.baseState = getDerivedStateFromProps);
	}
	var classComponentUpdater = {
		enqueueSetState: function(inst, payload, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.payload = payload;
			void 0 !== callback && null !== callback && (update.callback = callback);
			payload = enqueueUpdate(inst, update, lane);
			null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
		},
		enqueueReplaceState: function(inst, payload, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.tag = 1;
			update.payload = payload;
			void 0 !== callback && null !== callback && (update.callback = callback);
			payload = enqueueUpdate(inst, update, lane);
			null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
		},
		enqueueForceUpdate: function(inst, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.tag = 2;
			void 0 !== callback && null !== callback && (update.callback = callback);
			callback = enqueueUpdate(inst, update, lane);
			null !== callback && (scheduleUpdateOnFiber(callback, inst, lane), entangleTransitions(callback, inst, lane));
		}
	};
	function checkShouldComponentUpdate(workInProgress, ctor, oldProps, newProps, oldState, newState, nextContext) {
		workInProgress = workInProgress.stateNode;
		return "function" === typeof workInProgress.shouldComponentUpdate ? workInProgress.shouldComponentUpdate(newProps, newState, nextContext) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual(oldProps, newProps) || !shallowEqual(oldState, newState) : !0;
	}
	function callComponentWillReceiveProps(workInProgress, instance, newProps, nextContext) {
		workInProgress = instance.state;
		"function" === typeof instance.componentWillReceiveProps && instance.componentWillReceiveProps(newProps, nextContext);
		"function" === typeof instance.UNSAFE_componentWillReceiveProps && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext);
		instance.state !== workInProgress && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
	}
	function resolveClassComponentProps(Component, baseProps) {
		var newProps = baseProps;
		if ("ref" in baseProps) {
			newProps = {};
			for (var propName in baseProps) "ref" !== propName && (newProps[propName] = baseProps[propName]);
		}
		if (Component = Component.defaultProps) {
			newProps === baseProps && (newProps = assign({}, newProps));
			for (var propName$77 in Component) void 0 === newProps[propName$77] && (newProps[propName$77] = Component[propName$77]);
		}
		return newProps;
	}
	function defaultOnUncaughtError(error) {
		reportGlobalError(error);
	}
	function defaultOnCaughtError(error) {
		console.error(error);
	}
	function defaultOnRecoverableError(error) {
		reportGlobalError(error);
	}
	function logUncaughtError(root, errorInfo) {
		try {
			(0, root.onUncaughtError)(errorInfo.value, { componentStack: errorInfo.stack });
		} catch (e$78) {
			setTimeout(function() {
				throw e$78;
			});
		}
	}
	function logCaughtError(root, boundary, errorInfo) {
		try {
			(0, root.onCaughtError)(errorInfo.value, {
				componentStack: errorInfo.stack,
				errorBoundary: 1 === boundary.tag ? boundary.stateNode : null
			});
		} catch (e$79) {
			setTimeout(function() {
				throw e$79;
			});
		}
	}
	function createRootErrorUpdate(root, errorInfo, lane) {
		lane = createUpdate(lane);
		lane.tag = 3;
		lane.payload = { element: null };
		lane.callback = function() {
			logUncaughtError(root, errorInfo);
		};
		return lane;
	}
	function createClassErrorUpdate(lane) {
		lane = createUpdate(lane);
		lane.tag = 3;
		return lane;
	}
	function initializeClassErrorUpdate(update, root, fiber, errorInfo) {
		var getDerivedStateFromError = fiber.type.getDerivedStateFromError;
		if ("function" === typeof getDerivedStateFromError) {
			var error = errorInfo.value;
			update.payload = function() {
				return getDerivedStateFromError(error);
			};
			update.callback = function() {
				logCaughtError(root, fiber, errorInfo);
			};
		}
		var inst = fiber.stateNode;
		null !== inst && "function" === typeof inst.componentDidCatch && (update.callback = function() {
			logCaughtError(root, fiber, errorInfo);
			"function" !== typeof getDerivedStateFromError && (null === legacyErrorBoundariesThatAlreadyFailed ? legacyErrorBoundariesThatAlreadyFailed = /* @__PURE__ */ new Set([this]) : legacyErrorBoundariesThatAlreadyFailed.add(this));
			var stack = errorInfo.stack;
			this.componentDidCatch(errorInfo.value, { componentStack: null !== stack ? stack : "" });
		});
	}
	function throwException(root, returnFiber, sourceFiber, value, rootRenderLanes) {
		sourceFiber.flags |= 32768;
		if (null !== value && "object" === typeof value && "function" === typeof value.then) {
			returnFiber = sourceFiber.alternate;
			null !== returnFiber && propagateParentContextChanges(returnFiber, sourceFiber, rootRenderLanes, !0);
			sourceFiber = suspenseHandlerStackCursor.current;
			if (null !== sourceFiber) {
				switch (sourceFiber.tag) {
					case 31:
					case 13:
					case 19: return null === shellBoundary ? renderDidSuspendDelayIfPossible() : null === sourceFiber.alternate && 0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 3), sourceFiber.flags &= -257, sourceFiber.flags |= 65536, sourceFiber.lanes = rootRenderLanes, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? sourceFiber.updateQueue = /* @__PURE__ */ new Set([value]) : returnFiber.add(value), attachPingListener(root, value, rootRenderLanes)), !1;
					case 22: return sourceFiber.flags |= 65536, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? (returnFiber = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([value])
					}, sourceFiber.updateQueue = returnFiber) : (sourceFiber = returnFiber.retryQueue, null === sourceFiber ? returnFiber.retryQueue = /* @__PURE__ */ new Set([value]) : sourceFiber.add(value)), attachPingListener(root, value, rootRenderLanes)), !1;
				}
				throw Error(formatProdErrorMessage(435, sourceFiber.tag));
			}
			attachPingListener(root, value, rootRenderLanes);
			renderDidSuspendDelayIfPossible();
			return !1;
		}
		if (isHydrating) return returnFiber = suspenseHandlerStackCursor.current, null !== returnFiber ? (0 === (returnFiber.flags & 65536) && (returnFiber.flags |= 256), returnFiber.flags |= 65536, returnFiber.lanes = rootRenderLanes, value !== HydrationMismatchException && (root = Error(formatProdErrorMessage(422), { cause: value }), queueHydrationError(createCapturedValueAtFiber(root, sourceFiber)))) : (value !== HydrationMismatchException && (returnFiber = Error(formatProdErrorMessage(423), { cause: value }), queueHydrationError(createCapturedValueAtFiber(returnFiber, sourceFiber))), root = root.current.alternate, root.flags |= 65536, rootRenderLanes &= -rootRenderLanes, root.lanes |= rootRenderLanes, value = createCapturedValueAtFiber(value, sourceFiber), rootRenderLanes = createRootErrorUpdate(root.stateNode, value, rootRenderLanes), enqueueCapturedUpdate(root, rootRenderLanes), 4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2)), !1;
		var wrapperError = Error(formatProdErrorMessage(520), { cause: value });
		wrapperError = createCapturedValueAtFiber(wrapperError, sourceFiber);
		null === workInProgressRootConcurrentErrors ? workInProgressRootConcurrentErrors = [wrapperError] : workInProgressRootConcurrentErrors.push(wrapperError);
		4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2);
		if (null === returnFiber) return !0;
		value = createCapturedValueAtFiber(value, sourceFiber);
		sourceFiber = returnFiber;
		do {
			switch (sourceFiber.tag) {
				case 3: return sourceFiber.flags |= 65536, root = rootRenderLanes & -rootRenderLanes, sourceFiber.lanes |= root, root = createRootErrorUpdate(sourceFiber.stateNode, value, root), enqueueCapturedUpdate(sourceFiber, root), !1;
				case 1:
					returnFiber = sourceFiber.type;
					wrapperError = sourceFiber.stateNode;
					if (0 === (sourceFiber.flags & 128) && ("function" === typeof returnFiber.getDerivedStateFromError || null !== wrapperError && "function" === typeof wrapperError.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(wrapperError)))) return sourceFiber.flags |= 65536, rootRenderLanes &= -rootRenderLanes, sourceFiber.lanes |= rootRenderLanes, rootRenderLanes = createClassErrorUpdate(rootRenderLanes), initializeClassErrorUpdate(rootRenderLanes, root, sourceFiber, value), enqueueCapturedUpdate(sourceFiber, rootRenderLanes), !1;
					break;
				case 22: if (null !== sourceFiber.memoizedState) return sourceFiber.flags |= 65536, !1;
			}
			sourceFiber = sourceFiber.return;
		} while (null !== sourceFiber);
		return !1;
	}
	var SelectiveHydrationException = Error(formatProdErrorMessage(461)), didReceiveUpdate = !1;
	function reconcileChildren(current, workInProgress, nextChildren, renderLanes) {
		workInProgress.child = null === current ? mountChildFibers(workInProgress, null, nextChildren, renderLanes) : reconcileChildFibers(workInProgress, current.child, nextChildren, renderLanes);
	}
	function updateForwardRef(current, workInProgress, Component, nextProps, renderLanes) {
		Component = Component.render;
		var ref = workInProgress.ref;
		if ("ref" in nextProps) {
			var propsWithoutRef = {};
			for (var key in nextProps) "ref" !== key && (propsWithoutRef[key] = nextProps[key]);
		} else propsWithoutRef = nextProps;
		prepareToReadContext(workInProgress);
		nextProps = renderWithHooks(current, workInProgress, Component, propsWithoutRef, ref, renderLanes);
		key = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && key && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, nextProps, renderLanes);
		return workInProgress.child;
	}
	function updateMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
		if (null === current) {
			var type = Component.type;
			if ("function" === typeof type && !shouldConstruct(type) && void 0 === type.defaultProps && null === Component.compare) return workInProgress.tag = 15, workInProgress.type = type, updateSimpleMemoComponent(current, workInProgress, type, nextProps, renderLanes);
			current = createFiberFromTypeAndProps(Component.type, null, nextProps, workInProgress, workInProgress.mode, renderLanes);
			current.ref = workInProgress.ref;
			current.return = workInProgress;
			return workInProgress.child = current;
		}
		type = current.child;
		if (!checkScheduledUpdateOrContext(current, renderLanes)) {
			var prevProps = type.memoizedProps;
			Component = Component.compare;
			Component = null !== Component ? Component : shallowEqual;
			if (Component(prevProps, nextProps) && current.ref === workInProgress.ref) return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		}
		workInProgress.flags |= 1;
		current = createWorkInProgress(type, nextProps);
		current.ref = workInProgress.ref;
		current.return = workInProgress;
		return workInProgress.child = current;
	}
	function updateSimpleMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
		if (null !== current) {
			var prevProps = current.memoizedProps;
			if (shallowEqual(prevProps, nextProps) && current.ref === workInProgress.ref) if (didReceiveUpdate = !1, workInProgress.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current, renderLanes)) 0 !== (current.flags & 131072) && (didReceiveUpdate = !0);
			else return workInProgress.lanes = current.lanes, bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		}
		return updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes);
	}
	function updateOffscreenComponent(current, workInProgress, renderLanes, nextProps) {
		var nextChildren = nextProps.children, prevState = null !== current ? current.memoizedState : null;
		null === current && null === workInProgress.stateNode && (workInProgress.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		});
		if ("hidden" === nextProps.mode) {
			if (0 !== (workInProgress.flags & 128)) {
				prevState = null !== prevState ? prevState.baseLanes | renderLanes : renderLanes;
				if (null !== current) {
					nextProps = workInProgress.child = current.child;
					for (nextChildren = 0; null !== nextProps;) nextChildren = nextChildren | nextProps.lanes | nextProps.childLanes, nextProps = nextProps.sibling;
					nextProps = nextChildren & ~prevState;
				} else nextProps = 0, workInProgress.child = null;
				return deferHiddenOffscreenComponent(current, workInProgress, prevState, renderLanes, nextProps);
			}
			if (0 !== (renderLanes & 536870912)) workInProgress.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, null !== current && pushTransition(workInProgress, null !== prevState ? prevState.cachePool : null), null !== prevState ? pushHiddenContext(workInProgress, prevState) : reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress);
			else return nextProps = workInProgress.lanes = 536870912, deferHiddenOffscreenComponent(current, workInProgress, null !== prevState ? prevState.baseLanes | renderLanes : renderLanes, renderLanes, nextProps);
		} else null !== prevState ? (pushTransition(workInProgress, prevState.cachePool), pushHiddenContext(workInProgress, prevState), reuseSuspenseHandlerOnStack(), workInProgress.memoizedState = null) : (null !== current && pushTransition(workInProgress, null), reuseHiddenContextOnStack(), reuseSuspenseHandlerOnStack());
		reconcileChildren(current, workInProgress, nextChildren, renderLanes);
		return workInProgress.child;
	}
	function bailoutOffscreenComponent(current, workInProgress) {
		null !== current && 22 === current.tag || null !== workInProgress.stateNode || (workInProgress.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		});
		return workInProgress.sibling;
	}
	function deferHiddenOffscreenComponent(current, workInProgress, nextBaseLanes, renderLanes, remainingChildLanes) {
		var JSCompiler_inline_result = peekCacheFromPool();
		JSCompiler_inline_result = null === JSCompiler_inline_result ? null : {
			parent: CacheContext._currentValue,
			pool: JSCompiler_inline_result
		};
		workInProgress.memoizedState = {
			baseLanes: nextBaseLanes,
			cachePool: JSCompiler_inline_result
		};
		null !== current && pushTransition(workInProgress, null);
		reuseHiddenContextOnStack();
		pushOffscreenSuspenseHandler(workInProgress);
		null !== current && propagateParentContextChanges(current, workInProgress, renderLanes, !0);
		workInProgress.childLanes = remainingChildLanes;
		return null;
	}
	function mountActivityChildren(workInProgress, nextProps) {
		nextProps = mountWorkInProgressOffscreenFiber({
			mode: nextProps.mode,
			children: nextProps.children
		}, workInProgress.mode);
		nextProps.ref = workInProgress.ref;
		workInProgress.child = nextProps;
		nextProps.return = workInProgress;
		return nextProps;
	}
	function retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes) {
		reconcileChildFibers(workInProgress, current.child, null, renderLanes);
		current = mountActivityChildren(workInProgress, workInProgress.pendingProps);
		current.flags |= 2;
		popSuspenseHandler(workInProgress);
		workInProgress.memoizedState = null;
		return current;
	}
	function updateActivityComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, didSuspend = 0 !== (workInProgress.flags & 128);
		workInProgress.flags &= -129;
		if (null === current) {
			if (isHydrating) {
				if ("hidden" === nextProps.mode) return current = mountActivityChildren(workInProgress, nextProps), workInProgress.lanes = 536870912, current.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, bailoutOffscreenComponent(null, current);
				pushDehydratedActivitySuspenseHandler(workInProgress);
				(current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = null !== current && "&" === current.data ? current : null, null !== current && (workInProgress.memoizedState = {
					dehydrated: current,
					treeContext: null !== treeContextProvider ? {
						id: treeContextId,
						overflow: treeContextOverflow
					} : null,
					retryLane: 536870912,
					hydrationErrors: null
				}, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
				if (null === current) throw throwOnHydrationMismatch(workInProgress);
				workInProgress.lanes = 536870912;
				return null;
			}
			return mountActivityChildren(workInProgress, nextProps);
		}
		var prevState = current.memoizedState;
		if (null !== prevState) {
			var dehydrated = prevState.dehydrated;
			pushDehydratedActivitySuspenseHandler(workInProgress);
			if (didSuspend) if (workInProgress.flags & 256) workInProgress.flags &= -257, workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
			else if (null !== workInProgress.memoizedState) workInProgress.child = current.child, workInProgress.flags |= 128, workInProgress = null;
			else throw Error(formatProdErrorMessage(558));
			else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, !1), didSuspend = 0 !== (renderLanes & current.childLanes), didReceiveUpdate || didSuspend) {
				if (null === currentTreeHiddenStackCursor.current) {
					nextProps = workInProgressRoot;
					if (null !== nextProps && (dehydrated = getBumpedLaneForHydration(nextProps, renderLanes), 0 !== dehydrated && dehydrated !== prevState.retryLane)) throw prevState.retryLane = dehydrated, enqueueConcurrentRenderForLane(current, dehydrated), scheduleUpdateOnFiber(nextProps, current, dehydrated), SelectiveHydrationException;
					renderDidSuspendDelayIfPossible();
				}
				workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
			} else current = prevState.treeContext, nextHydratableInstance = getNextHydratable(dehydrated.nextSibling), hydrationParentFiber = workInProgress, isHydrating = !0, hydrationErrors = null, rootOrSingletonContext = !1, null !== current && restoreSuspendedTreeContext(workInProgress, current), workInProgress = mountActivityChildren(workInProgress, nextProps), workInProgress.flags |= 0x8001000;
			return workInProgress;
		}
		current = createWorkInProgress(current.child, {
			mode: nextProps.mode,
			children: nextProps.children
		});
		current.ref = workInProgress.ref;
		workInProgress.child = current;
		current.return = workInProgress;
		return current;
	}
	function markRef(current, workInProgress) {
		var ref = workInProgress.ref;
		if (null === ref) null !== current && null !== current.ref && (workInProgress.flags |= 4194816);
		else {
			if ("function" !== typeof ref && "object" !== typeof ref) throw Error(formatProdErrorMessage(284));
			if (null === current || current.ref !== ref) workInProgress.flags |= 4194816;
		}
	}
	function updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes) {
		prepareToReadContext(workInProgress);
		Component = renderWithHooks(current, workInProgress, Component, nextProps, void 0, renderLanes);
		nextProps = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && nextProps && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, Component, renderLanes);
		return workInProgress.child;
	}
	function replayFunctionComponent(current, workInProgress, nextProps, Component, secondArg, renderLanes) {
		prepareToReadContext(workInProgress);
		workInProgress.updateQueue = null;
		nextProps = renderWithHooksAgain(workInProgress, Component, nextProps, secondArg);
		finishRenderingHooks(current);
		Component = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && Component && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, nextProps, renderLanes);
		return workInProgress.child;
	}
	function updateClassComponent(current, workInProgress, Component, nextProps, renderLanes) {
		prepareToReadContext(workInProgress);
		if (null === workInProgress.stateNode) {
			var context = emptyContextObject, contextType = Component.contextType;
			"object" === typeof contextType && null !== contextType && (context = readContext(contextType));
			context = new Component(nextProps, context);
			workInProgress.memoizedState = null !== context.state && void 0 !== context.state ? context.state : null;
			context.updater = classComponentUpdater;
			workInProgress.stateNode = context;
			context._reactInternals = workInProgress;
			context = workInProgress.stateNode;
			context.props = nextProps;
			context.state = workInProgress.memoizedState;
			context.refs = {};
			initializeUpdateQueue(workInProgress);
			contextType = Component.contextType;
			context.context = "object" === typeof contextType && null !== contextType ? readContext(contextType) : emptyContextObject;
			context.state = workInProgress.memoizedState;
			contextType = Component.getDerivedStateFromProps;
			"function" === typeof contextType && (applyDerivedStateFromProps(workInProgress, Component, contextType, nextProps), context.state = workInProgress.memoizedState);
			"function" === typeof Component.getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || (contextType = context.state, "function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount(), contextType !== context.state && classComponentUpdater.enqueueReplaceState(context, context.state, null), processUpdateQueue(workInProgress, nextProps, context, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction(), context.state = workInProgress.memoizedState);
			"function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308);
			nextProps = !0;
		} else if (null === current) {
			context = workInProgress.stateNode;
			var unresolvedOldProps = workInProgress.memoizedProps, oldProps = resolveClassComponentProps(Component, unresolvedOldProps);
			context.props = oldProps;
			var oldContext = context.context, contextType$jscomp$0 = Component.contextType;
			contextType = emptyContextObject;
			"object" === typeof contextType$jscomp$0 && null !== contextType$jscomp$0 && (contextType = readContext(contextType$jscomp$0));
			var getDerivedStateFromProps = Component.getDerivedStateFromProps;
			contextType$jscomp$0 = "function" === typeof getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate;
			unresolvedOldProps = workInProgress.pendingProps !== unresolvedOldProps;
			contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (unresolvedOldProps || oldContext !== contextType) && callComponentWillReceiveProps(workInProgress, context, nextProps, contextType);
			hasForceUpdate = !1;
			var oldState = workInProgress.memoizedState;
			context.state = oldState;
			processUpdateQueue(workInProgress, nextProps, context, renderLanes);
			suspendIfUpdateReadFromEntangledAsyncAction();
			oldContext = workInProgress.memoizedState;
			unresolvedOldProps || oldState !== oldContext || hasForceUpdate ? ("function" === typeof getDerivedStateFromProps && (applyDerivedStateFromProps(workInProgress, Component, getDerivedStateFromProps, nextProps), oldContext = workInProgress.memoizedState), (oldProps = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, oldProps, nextProps, oldState, oldContext, contextType)) ? (contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || ("function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount()), "function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308)) : ("function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = oldContext), context.props = nextProps, context.state = oldContext, context.context = contextType, nextProps = oldProps) : ("function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308), nextProps = !1);
		} else {
			context = workInProgress.stateNode;
			cloneUpdateQueue(current, workInProgress);
			contextType = workInProgress.memoizedProps;
			contextType$jscomp$0 = resolveClassComponentProps(Component, contextType);
			context.props = contextType$jscomp$0;
			getDerivedStateFromProps = workInProgress.pendingProps;
			oldState = context.context;
			oldContext = Component.contextType;
			oldProps = emptyContextObject;
			"object" === typeof oldContext && null !== oldContext && (oldProps = readContext(oldContext));
			unresolvedOldProps = Component.getDerivedStateFromProps;
			(oldContext = "function" === typeof unresolvedOldProps || "function" === typeof context.getSnapshotBeforeUpdate) || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (contextType !== getDerivedStateFromProps || oldState !== oldProps) && callComponentWillReceiveProps(workInProgress, context, nextProps, oldProps);
			hasForceUpdate = !1;
			oldState = workInProgress.memoizedState;
			context.state = oldState;
			processUpdateQueue(workInProgress, nextProps, context, renderLanes);
			suspendIfUpdateReadFromEntangledAsyncAction();
			var newState = workInProgress.memoizedState;
			contextType !== getDerivedStateFromProps || oldState !== newState || hasForceUpdate || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies) ? ("function" === typeof unresolvedOldProps && (applyDerivedStateFromProps(workInProgress, Component, unresolvedOldProps, nextProps), newState = workInProgress.memoizedState), (contextType$jscomp$0 = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, contextType$jscomp$0, nextProps, oldState, newState, oldProps) || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies)) ? (oldContext || "function" !== typeof context.UNSAFE_componentWillUpdate && "function" !== typeof context.componentWillUpdate || ("function" === typeof context.componentWillUpdate && context.componentWillUpdate(nextProps, newState, oldProps), "function" === typeof context.UNSAFE_componentWillUpdate && context.UNSAFE_componentWillUpdate(nextProps, newState, oldProps)), "function" === typeof context.componentDidUpdate && (workInProgress.flags |= 4), "function" === typeof context.getSnapshotBeforeUpdate && (workInProgress.flags |= 1024)) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = newState), context.props = nextProps, context.state = newState, context.context = oldProps, nextProps = contextType$jscomp$0) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), nextProps = !1);
		}
		context = nextProps;
		markRef(current, workInProgress);
		nextProps = 0 !== (workInProgress.flags & 128);
		context || nextProps ? (context = workInProgress.stateNode, Component = nextProps && "function" !== typeof Component.getDerivedStateFromError ? null : context.render(), workInProgress.flags |= 1, null !== current && nextProps ? (workInProgress.child = reconcileChildFibers(workInProgress, current.child, null, renderLanes), workInProgress.child = reconcileChildFibers(workInProgress, null, Component, renderLanes)) : reconcileChildren(current, workInProgress, Component, renderLanes), workInProgress.memoizedState = context.state, current = workInProgress.child) : current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		return current;
	}
	function mountHostRootWithoutHydrating(current, workInProgress, nextChildren, renderLanes) {
		resetHydrationState();
		workInProgress.flags |= 256;
		reconcileChildren(current, workInProgress, nextChildren, renderLanes);
		return workInProgress.child;
	}
	var SUSPENDED_MARKER = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function mountSuspenseOffscreenState(renderLanes) {
		return {
			baseLanes: renderLanes,
			cachePool: getSuspendedCache()
		};
	}
	function getRemainingWorkInPrimaryTree(current, primaryTreeDidDefer, renderLanes) {
		current = null !== current ? current.childLanes & ~renderLanes : 0;
		primaryTreeDidDefer && (current |= workInProgressDeferredLane);
		return current;
	}
	function updateSuspenseComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, showFallback = !1, didSuspend = 0 !== (workInProgress.flags & 128), JSCompiler_temp;
		(JSCompiler_temp = didSuspend) || (JSCompiler_temp = null !== current && null === current.memoizedState ? !1 : 0 !== (suspenseStackCursor.current & 2));
		JSCompiler_temp && (showFallback = !0, workInProgress.flags &= -129);
		JSCompiler_temp = 0 !== (workInProgress.flags & 32);
		workInProgress.flags &= -33;
		if (null === current) {
			if (isHydrating) {
				showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress) : reuseSuspenseHandlerOnStack();
				(current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = null !== current && "&" !== current.data ? current : null, null !== current && (workInProgress.memoizedState = {
					dehydrated: current,
					treeContext: null !== treeContextProvider ? {
						id: treeContextId,
						overflow: treeContextOverflow
					} : null,
					retryLane: 536870912,
					hydrationErrors: null
				}, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
				if (null === current) throw throwOnHydrationMismatch(workInProgress);
				isSuspenseInstanceFallback(current) ? workInProgress.lanes = 32 : workInProgress.lanes = 536870912;
				return null;
			}
			didSuspend = nextProps.children;
			nextProps = nextProps.fallback;
			if (showFallback) return reuseSuspenseHandlerOnStack(), showFallback = workInProgress.mode, didSuspend = mountWorkInProgressOffscreenFiber({
				mode: "hidden",
				children: didSuspend
			}, showFallback), nextProps = createFiberFromFragment(nextProps, showFallback, renderLanes, null), didSuspend.return = workInProgress, nextProps.return = workInProgress, didSuspend.sibling = nextProps, workInProgress.child = didSuspend, nextProps = workInProgress.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes), nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(null, nextProps);
			pushPrimaryTreeSuspenseHandler(workInProgress);
			return mountSuspensePrimaryChildren(workInProgress, didSuspend);
		}
		var prevState = current.memoizedState;
		if (null !== prevState) {
			var dehydrated$96 = prevState.dehydrated;
			if (null !== dehydrated$96) return updateDehydratedSuspenseComponent(current, workInProgress, didSuspend, JSCompiler_temp, nextProps, dehydrated$96, prevState, renderLanes);
		}
		if (showFallback) return reuseSuspenseHandlerOnStack(), showFallback = nextProps.fallback, didSuspend = workInProgress.mode, prevState = current.child, dehydrated$96 = prevState.sibling, nextProps = createWorkInProgress(prevState, {
			mode: "hidden",
			children: nextProps.children
		}), nextProps.subtreeFlags = prevState.subtreeFlags & 0x47f00000, null !== dehydrated$96 ? showFallback = createWorkInProgress(dehydrated$96, showFallback) : (showFallback = createFiberFromFragment(showFallback, didSuspend, renderLanes, null), showFallback.flags |= 2), showFallback.return = workInProgress, nextProps.return = workInProgress, nextProps.sibling = showFallback, workInProgress.child = nextProps, bailoutOffscreenComponent(null, nextProps), nextProps = workInProgress.child, showFallback = current.child.memoizedState, null === showFallback ? showFallback = mountSuspenseOffscreenState(renderLanes) : (didSuspend = showFallback.cachePool, null !== didSuspend ? (prevState = CacheContext._currentValue, didSuspend = didSuspend.parent !== prevState ? {
			parent: prevState,
			pool: prevState
		} : didSuspend) : didSuspend = getSuspendedCache(), showFallback = {
			baseLanes: showFallback.baseLanes | renderLanes,
			cachePool: didSuspend
		}), nextProps.memoizedState = showFallback, nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(current.child, nextProps);
		pushPrimaryTreeSuspenseHandler(workInProgress);
		renderLanes = current.child;
		current = renderLanes.sibling;
		renderLanes = createWorkInProgress(renderLanes, {
			mode: "visible",
			children: nextProps.children
		});
		renderLanes.return = workInProgress;
		renderLanes.sibling = null;
		null !== current && (JSCompiler_temp = workInProgress.deletions, null === JSCompiler_temp ? (workInProgress.deletions = [current], workInProgress.flags |= 16) : JSCompiler_temp.push(current));
		workInProgress.child = renderLanes;
		workInProgress.memoizedState = null;
		return renderLanes;
	}
	function mountSuspensePrimaryChildren(workInProgress, primaryChildren) {
		primaryChildren = mountWorkInProgressOffscreenFiber({
			mode: "visible",
			children: primaryChildren
		}, workInProgress.mode);
		primaryChildren.return = workInProgress;
		return workInProgress.child = primaryChildren;
	}
	function mountWorkInProgressOffscreenFiber(offscreenProps, mode) {
		offscreenProps = createFiberImplClass(22, offscreenProps, null, mode);
		offscreenProps.lanes = 0;
		return offscreenProps;
	}
	function retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes) {
		reconcileChildFibers(workInProgress, current.child, null, renderLanes);
		current = mountSuspensePrimaryChildren(workInProgress, workInProgress.pendingProps.children);
		current.flags |= 2;
		workInProgress.memoizedState = null;
		return current;
	}
	function updateDehydratedSuspenseComponent(current, workInProgress, didSuspend, didPrimaryChildrenDefer, nextProps, suspenseInstance, suspenseState, renderLanes) {
		if (didSuspend) {
			if (workInProgress.flags & 256) return pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags &= -257, retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
			if (null !== workInProgress.memoizedState) return reuseSuspenseHandlerOnStack(), workInProgress.child = current.child, workInProgress.flags |= 128, null;
			reuseSuspenseHandlerOnStack();
			suspenseInstance = nextProps.fallback;
			suspenseState = workInProgress.mode;
			nextProps = mountWorkInProgressOffscreenFiber({
				mode: "visible",
				children: nextProps.children
			}, suspenseState);
			suspenseInstance = createFiberFromFragment(suspenseInstance, suspenseState, renderLanes, null);
			suspenseInstance.flags |= 2;
			nextProps.return = workInProgress;
			suspenseInstance.return = workInProgress;
			nextProps.sibling = suspenseInstance;
			workInProgress.child = nextProps;
			reconcileChildFibers(workInProgress, current.child, null, renderLanes);
			nextProps = workInProgress.child;
			nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes);
			nextProps.childLanes = getRemainingWorkInPrimaryTree(current, didPrimaryChildrenDefer, renderLanes);
			workInProgress.memoizedState = SUSPENDED_MARKER;
			return bailoutOffscreenComponent(null, nextProps);
		}
		pushPrimaryTreeSuspenseHandler(workInProgress);
		if (isSuspenseInstanceFallback(suspenseInstance)) {
			didPrimaryChildrenDefer = suspenseInstance.nextSibling && suspenseInstance.nextSibling.dataset;
			if (didPrimaryChildrenDefer) var digest = didPrimaryChildrenDefer.dgst;
			didPrimaryChildrenDefer = digest;
			"" !== didPrimaryChildrenDefer && (nextProps = Error(formatProdErrorMessage(419)), nextProps.stack = "", nextProps.digest = didPrimaryChildrenDefer, queueHydrationError({
				value: nextProps,
				source: null,
				stack: null
			}));
			return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
		}
		didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, !1);
		didPrimaryChildrenDefer = 0 !== (renderLanes & current.childLanes);
		if (didReceiveUpdate || didPrimaryChildrenDefer) {
			if (null !== currentTreeHiddenStackCursor.current) return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
			didPrimaryChildrenDefer = workInProgressRoot;
			if (null !== didPrimaryChildrenDefer && (nextProps = getBumpedLaneForHydration(didPrimaryChildrenDefer, renderLanes), 0 !== nextProps && nextProps !== suspenseState.retryLane)) throw suspenseState.retryLane = nextProps, enqueueConcurrentRenderForLane(current, nextProps), scheduleUpdateOnFiber(didPrimaryChildrenDefer, current, nextProps), SelectiveHydrationException;
			isSuspenseInstancePending(suspenseInstance) || renderDidSuspendDelayIfPossible();
			return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
		}
		if (isSuspenseInstancePending(suspenseInstance)) return workInProgress.flags |= 192, workInProgress.child = current.child, null;
		current = suspenseState.treeContext;
		nextHydratableInstance = getNextHydratable(suspenseInstance.nextSibling);
		hydrationParentFiber = workInProgress;
		isHydrating = !0;
		hydrationErrors = null;
		rootOrSingletonContext = !1;
		null !== current && restoreSuspendedTreeContext(workInProgress, current);
		workInProgress = mountSuspensePrimaryChildren(workInProgress, nextProps.children);
		workInProgress.flags |= 0x8001000;
		return workInProgress;
	}
	function scheduleSuspenseWorkOnFiber(fiber, renderLanes, propagationRoot) {
		fiber.lanes |= renderLanes;
		var alternate = fiber.alternate;
		null !== alternate && (alternate.lanes |= renderLanes);
		scheduleContextWorkOnParentPath(fiber.return, renderLanes, propagationRoot);
	}
	function findLastContentRow(firstChild) {
		for (var lastContentRow = null; null !== firstChild;) {
			var currentRow = firstChild.alternate;
			null !== currentRow && null === findFirstSuspended(currentRow) && (lastContentRow = firstChild);
			firstChild = firstChild.sibling;
		}
		return lastContentRow;
	}
	function initSuspenseListRenderState(workInProgress, isBackwards, tail, lastContentRow, tailMode, treeForkCount) {
		var renderState = workInProgress.memoizedState;
		null === renderState ? workInProgress.memoizedState = {
			isBackwards,
			rendering: null,
			renderingStartTime: 0,
			last: lastContentRow,
			tail,
			tailMode,
			treeForkCount
		} : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode, renderState.treeForkCount = treeForkCount);
	}
	function reverseChildren(fiber) {
		var row = fiber.child;
		for (fiber.child = null; null !== row;) {
			var nextRow = row.sibling;
			row.sibling = fiber.child;
			fiber.child = row;
			row = nextRow;
		}
	}
	function updateSuspenseListComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail;
		nextProps = nextProps.children;
		var suspenseContext = suspenseStackCursor.current;
		if (workInProgress.flags & 128) return pushSuspenseListContext(workInProgress, suspenseContext), null;
		var shouldForceFallback = 0 !== (suspenseContext & 2);
		shouldForceFallback ? (suspenseContext = suspenseContext & 1 | 2, workInProgress.flags |= 128) : suspenseContext &= 1;
		pushSuspenseListContext(workInProgress, suspenseContext);
		"backwards" === revealOrder && null !== current ? (reverseChildren(current), reconcileChildren(current, workInProgress, nextProps, renderLanes), reverseChildren(current)) : reconcileChildren(current, workInProgress, nextProps, renderLanes);
		nextProps = isHydrating ? treeForkCount : 0;
		if (!shouldForceFallback && null !== current && 0 !== (current.flags & 128)) a: for (current = workInProgress.child; null !== current;) {
			if (13 === current.tag) null !== current.memoizedState && scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
			else if (19 === current.tag) scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
			else if (null !== current.child) {
				current.child.return = current;
				current = current.child;
				continue;
			}
			if (current === workInProgress) break a;
			for (; null === current.sibling;) {
				if (null === current.return || current.return === workInProgress) break a;
				current = current.return;
			}
			current.sibling.return = current.return;
			current = current.sibling;
		}
		switch (revealOrder) {
			case "backwards":
				renderLanes = findLastContentRow(workInProgress.child);
				null === renderLanes ? (revealOrder = workInProgress.child, workInProgress.child = null) : (revealOrder = renderLanes.sibling, renderLanes.sibling = null, reverseChildren(workInProgress));
				initSuspenseListRenderState(workInProgress, !0, revealOrder, null, tailMode, nextProps);
				break;
			case "unstable_legacy-backwards":
				renderLanes = null;
				revealOrder = workInProgress.child;
				for (workInProgress.child = null; null !== revealOrder;) {
					current = revealOrder.alternate;
					if (null !== current && null === findFirstSuspended(current)) {
						workInProgress.child = revealOrder;
						break;
					}
					current = revealOrder.sibling;
					revealOrder.sibling = renderLanes;
					renderLanes = revealOrder;
					revealOrder = current;
				}
				initSuspenseListRenderState(workInProgress, !0, renderLanes, null, tailMode, nextProps);
				break;
			case "together":
				initSuspenseListRenderState(workInProgress, !1, null, null, void 0, nextProps);
				break;
			case "independent":
				workInProgress.memoizedState = null;
				break;
			default: renderLanes = findLastContentRow(workInProgress.child), null === renderLanes ? (revealOrder = workInProgress.child, workInProgress.child = null) : (revealOrder = renderLanes.sibling, renderLanes.sibling = null), initSuspenseListRenderState(workInProgress, !1, revealOrder, renderLanes, tailMode, nextProps);
		}
		return workInProgress.child;
	}
	function updateContextProvider(current, workInProgress, renderLanes) {
		var newProps = workInProgress.pendingProps;
		pushProvider(workInProgress, workInProgress.type, newProps.value);
		reconcileChildren(current, workInProgress, newProps.children, renderLanes);
		return workInProgress.child;
	}
	function bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes) {
		null !== current && (workInProgress.dependencies = current.dependencies);
		workInProgressRootSkippedLanes |= workInProgress.lanes;
		if (0 === (renderLanes & workInProgress.childLanes)) if (null !== current) {
			if (propagateParentContextChanges(current, workInProgress, renderLanes, !1), 0 === (renderLanes & workInProgress.childLanes)) return null;
		} else return null;
		if (null !== current && workInProgress.child !== current.child) throw Error(formatProdErrorMessage(153));
		if (null !== workInProgress.child) {
			current = workInProgress.child;
			renderLanes = createWorkInProgress(current, current.pendingProps);
			workInProgress.child = renderLanes;
			for (renderLanes.return = workInProgress; null !== current.sibling;) current = current.sibling, renderLanes = renderLanes.sibling = createWorkInProgress(current, current.pendingProps), renderLanes.return = workInProgress;
			renderLanes.sibling = null;
		}
		return workInProgress.child;
	}
	function checkScheduledUpdateOrContext(current, renderLanes) {
		if (0 !== (current.lanes & renderLanes)) return !0;
		current = current.dependencies;
		return null !== current && checkIfContextChanged(current) ? !0 : !1;
	}
	function attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes) {
		switch (workInProgress.tag) {
			case 3:
				pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
				pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
				resetHydrationState();
				break;
			case 27:
			case 5:
				pushHostContext(workInProgress);
				break;
			case 4:
				pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
				break;
			case 10:
				pushProvider(workInProgress, workInProgress.type, workInProgress.memoizedProps.value);
				break;
			case 31:
				if (null !== workInProgress.memoizedState) return workInProgress.flags |= 128, pushDehydratedActivitySuspenseHandler(workInProgress), null;
				break;
			case 13:
				var state$108 = workInProgress.memoizedState;
				if (null !== state$108) {
					if (null !== state$108.dehydrated) return pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags |= 128, null;
					state$108 = propagateParentContextChanges(current, workInProgress, renderLanes, !1);
					var primaryChildLanes = workInProgress.child.childLanes;
					if (state$108 || 0 !== (renderLanes & primaryChildLanes)) return updateSuspenseComponent(current, workInProgress, renderLanes);
					pushPrimaryTreeSuspenseHandler(workInProgress);
					current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
					return null !== current ? current.sibling : null;
				}
				pushPrimaryTreeSuspenseHandler(workInProgress);
				break;
			case 19:
				if (workInProgress.flags & 128) return updateSuspenseListComponent(current, workInProgress, renderLanes);
				primaryChildLanes = 0 !== (current.flags & 128);
				state$108 = 0 !== (renderLanes & workInProgress.childLanes);
				state$108 || (propagateParentContextChanges(current, workInProgress, renderLanes, !1), state$108 = 0 !== (renderLanes & workInProgress.childLanes));
				if (primaryChildLanes) {
					if (state$108) return updateSuspenseListComponent(current, workInProgress, renderLanes);
					workInProgress.flags |= 128;
				}
				primaryChildLanes = workInProgress.memoizedState;
				null !== primaryChildLanes && (primaryChildLanes.rendering = null, primaryChildLanes.tail = null, primaryChildLanes.lastEffect = null);
				pushSuspenseListContext(workInProgress, suspenseStackCursor.current);
				if (state$108) break;
				else return null;
			case 22: return workInProgress.lanes = 0, updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
			case 24: pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
		}
		return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
	}
	function beginWork(current, workInProgress, renderLanes) {
		if (null !== current) if (current.memoizedProps !== workInProgress.pendingProps) didReceiveUpdate = !0;
		else {
			if (!checkScheduledUpdateOrContext(current, renderLanes) && 0 === (workInProgress.flags & 128)) return didReceiveUpdate = !1, attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes);
			didReceiveUpdate = 0 !== (current.flags & 131072) ? !0 : !1;
		}
		else didReceiveUpdate = !1, isHydrating && 0 !== (workInProgress.flags & 1048576) && pushTreeId(workInProgress, treeForkCount, workInProgress.index);
		workInProgress.lanes = 0;
		switch (workInProgress.tag) {
			case 16:
				a: {
					var props = workInProgress.pendingProps;
					current = resolveLazy(workInProgress.elementType);
					workInProgress.type = current;
					if ("function" === typeof current) shouldConstruct(current) ? (props = resolveClassComponentProps(current, props), workInProgress.tag = 1, workInProgress = updateClassComponent(null, workInProgress, current, props, renderLanes)) : (workInProgress.tag = 0, workInProgress = updateFunctionComponent(null, workInProgress, current, props, renderLanes));
					else {
						if (void 0 !== current && null !== current) {
							var $$typeof = current.$$typeof;
							if ($$typeof === REACT_FORWARD_REF_TYPE) {
								workInProgress.tag = 11;
								workInProgress = updateForwardRef(null, workInProgress, current, props, renderLanes);
								break a;
							} else if ($$typeof === REACT_MEMO_TYPE) {
								workInProgress.tag = 14;
								workInProgress = updateMemoComponent(null, workInProgress, current, props, renderLanes);
								break a;
							} else if ($$typeof === REACT_CONTEXT_TYPE) {
								workInProgress.tag = 10;
								workInProgress.type = current;
								workInProgress = updateContextProvider(null, workInProgress, renderLanes);
								break a;
							}
						}
						workInProgress = getComponentNameFromType(current) || current;
						throw Error(formatProdErrorMessage(306, workInProgress, ""));
					}
				}
				return workInProgress;
			case 0: return updateFunctionComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 1: return props = workInProgress.type, $$typeof = resolveClassComponentProps(props, workInProgress.pendingProps), updateClassComponent(current, workInProgress, props, $$typeof, renderLanes);
			case 3:
				a: {
					pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
					if (null === current) throw Error(formatProdErrorMessage(387));
					props = workInProgress.pendingProps;
					var prevState = workInProgress.memoizedState;
					$$typeof = prevState.element;
					cloneUpdateQueue(current, workInProgress);
					processUpdateQueue(workInProgress, props, null, renderLanes);
					var nextState = workInProgress.memoizedState;
					props = nextState.cache;
					pushProvider(workInProgress, CacheContext, props);
					props !== prevState.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, !0);
					suspendIfUpdateReadFromEntangledAsyncAction();
					props = nextState.element;
					if (prevState.isDehydrated) if (prevState = {
						element: props,
						isDehydrated: !1,
						cache: nextState.cache
					}, workInProgress.updateQueue.baseState = prevState, workInProgress.memoizedState = prevState, workInProgress.flags & 256) {
						workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
						break a;
					} else if (props !== $$typeof) {
						$$typeof = createCapturedValueAtFiber(Error(formatProdErrorMessage(424)), workInProgress);
						queueHydrationError($$typeof);
						workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
						break a;
					} else {
						current = workInProgress.stateNode.containerInfo;
						switch (current.nodeType) {
							case 9:
								current = current.body;
								break;
							default: current = "HTML" === current.nodeName ? current.ownerDocument.body : current;
						}
						nextHydratableInstance = getNextHydratable(current.firstChild);
						hydrationParentFiber = workInProgress;
						isHydrating = !0;
						hydrationErrors = null;
						rootOrSingletonContext = !0;
						renderLanes = mountChildFibers(workInProgress, null, props, renderLanes);
						for (workInProgress.child = renderLanes; renderLanes;) renderLanes.flags = renderLanes.flags & -3 | 0x8001000, renderLanes = renderLanes.sibling;
					}
					else {
						resetHydrationState();
						if (props === $$typeof) {
							workInProgress = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
							break a;
						}
						reconcileChildren(current, workInProgress, props, renderLanes);
					}
					workInProgress = workInProgress.child;
				}
				return workInProgress;
			case 26: return markRef(current, workInProgress), null === current ? (renderLanes = getResource(workInProgress.type, null, workInProgress.pendingProps, null)) ? workInProgress.memoizedState = renderLanes : isHydrating || (workInProgress.stateNode = createHoistableInstance(workInProgress.type, workInProgress.pendingProps, rootInstanceStackCursor.current, workInProgress)) : workInProgress.memoizedState = getResource(workInProgress.type, current.memoizedProps, workInProgress.pendingProps, current.memoizedState), null;
			case 27: return pushHostContext(workInProgress), null === current && isHydrating && (props = workInProgress.stateNode = resolveSingletonInstance(workInProgress.type, workInProgress.pendingProps, rootInstanceStackCursor.current), hydrationParentFiber = workInProgress, rootOrSingletonContext = !0, $$typeof = nextHydratableInstance, isSingletonScope(workInProgress.type) ? (previousHydratableOnEnteringScopedSingleton = $$typeof, nextHydratableInstance = getNextHydratable(props.firstChild)) : nextHydratableInstance = $$typeof), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), markRef(current, workInProgress), null === current && (workInProgress.flags |= 4194304), workInProgress.child;
			case 5:
				if (null === current && isHydrating) {
					if ($$typeof = props = nextHydratableInstance) props = canHydrateInstance(props, workInProgress.type, workInProgress.pendingProps, rootOrSingletonContext), null !== props ? (workInProgress.stateNode = props, hydrationParentFiber = workInProgress, nextHydratableInstance = getNextHydratable(props.firstChild), rootOrSingletonContext = !1, $$typeof = !0) : $$typeof = !1;
					$$typeof || throwOnHydrationMismatch(workInProgress);
				}
				pushHostContext(workInProgress);
				$$typeof = workInProgress.type;
				prevState = workInProgress.pendingProps;
				nextState = null !== current ? current.memoizedProps : null;
				props = prevState.children;
				shouldSetTextContent($$typeof, prevState) ? props = null : null !== nextState && shouldSetTextContent($$typeof, nextState) && (workInProgress.flags |= 32);
				null !== workInProgress.memoizedState && ($$typeof = renderWithHooks(current, workInProgress, TransitionAwareHostComponent, null, null, renderLanes), HostTransitionContext._currentValue = $$typeof);
				markRef(current, workInProgress);
				reconcileChildren(current, workInProgress, props, renderLanes);
				return workInProgress.child;
			case 6:
				if (null === current && isHydrating) {
					if (current = renderLanes = nextHydratableInstance) renderLanes = canHydrateTextInstance(renderLanes, workInProgress.pendingProps, rootOrSingletonContext), null !== renderLanes ? (workInProgress.stateNode = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null, current = !0) : current = !1;
					current || throwOnHydrationMismatch(workInProgress);
				}
				return null;
			case 13: return updateSuspenseComponent(current, workInProgress, renderLanes);
			case 4: return pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo), props = workInProgress.pendingProps, null === current ? workInProgress.child = reconcileChildFibers(workInProgress, null, props, renderLanes) : reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 11: return updateForwardRef(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 7: return props = workInProgress.pendingProps, markRef(current, workInProgress), reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 8: return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 12: return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 10: return updateContextProvider(current, workInProgress, renderLanes);
			case 9: return $$typeof = workInProgress.type._context, props = workInProgress.pendingProps.children, prepareToReadContext(workInProgress), $$typeof = readContext($$typeof), props = props($$typeof), workInProgress.flags |= 1, reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 14: return updateMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 15: return updateSimpleMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 19: return updateSuspenseListComponent(current, workInProgress, renderLanes);
			case 31: return updateActivityComponent(current, workInProgress, renderLanes);
			case 22: return updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
			case 24: return prepareToReadContext(workInProgress), props = readContext(CacheContext), null === current ? ($$typeof = peekCacheFromPool(), null === $$typeof && ($$typeof = workInProgressRoot, prevState = createCache(), $$typeof.pooledCache = prevState, prevState.refCount++, null !== prevState && ($$typeof.pooledCacheLanes |= renderLanes), $$typeof = prevState), workInProgress.memoizedState = {
				parent: props,
				cache: $$typeof
			}, initializeUpdateQueue(workInProgress), pushProvider(workInProgress, CacheContext, $$typeof)) : (0 !== (current.lanes & renderLanes) && (cloneUpdateQueue(current, workInProgress), processUpdateQueue(workInProgress, null, null, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction()), $$typeof = current.memoizedState, prevState = workInProgress.memoizedState, $$typeof.parent !== props ? ($$typeof = {
				parent: props,
				cache: props
			}, workInProgress.memoizedState = $$typeof, 0 === workInProgress.lanes && (workInProgress.memoizedState = workInProgress.updateQueue.baseState = $$typeof), pushProvider(workInProgress, CacheContext, props)) : (props = prevState.cache, pushProvider(workInProgress, CacheContext, props), props !== $$typeof.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, !0))), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 30: return null === workInProgress.stateNode && (workInProgress.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), props = workInProgress.pendingProps, null != props.name && "auto" !== props.name ? workInProgress.flags |= null === current ? 18882560 : 18874368 : isHydrating && pushMaterializedTreeId(workInProgress), null !== current && current.memoizedProps.name !== props.name ? workInProgress.flags |= 4194816 : markRef(current, workInProgress), reconcileChildren(current, workInProgress, props.children, renderLanes), workInProgress.child;
			case 29: throw workInProgress.pendingProps;
		}
		throw Error(formatProdErrorMessage(156, workInProgress.tag));
	}
	function markUpdate(workInProgress) {
		workInProgress.flags |= 4;
	}
	function preloadInstanceAndSuspendIfNeeded(workInProgress, type, oldProps, newProps, renderLanes) {
		var JSCompiler_temp;
		if (JSCompiler_temp = 0 !== (workInProgress.mode & 32)) JSCompiler_temp = null === oldProps ? maySuspendCommit(type, newProps) : maySuspendCommit(type, newProps) && (newProps.src !== oldProps.src || newProps.srcSet !== oldProps.srcSet);
		if (JSCompiler_temp) {
			if (workInProgress.flags |= 16777216, (renderLanes & 335544128) === renderLanes) if (workInProgress.stateNode.complete) workInProgress.flags |= 8192;
			else if (shouldRemainOnPreviousScreen()) workInProgress.flags |= 8192;
			else throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
		} else workInProgress.flags &= -16777217;
	}
	function preloadResourceAndSuspendIfNeeded(workInProgress, resource) {
		if ("stylesheet" !== resource.type || 0 !== (resource.state.loading & 4)) workInProgress.flags &= -16777217;
		else if (workInProgress.flags |= 16777216, !preloadResource(resource)) if (shouldRemainOnPreviousScreen()) workInProgress.flags |= 8192;
		else throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
	}
	function scheduleRetryEffect(workInProgress, retryQueue) {
		null !== retryQueue && (workInProgress.flags |= 4);
		workInProgress.flags & 16384 && (retryQueue = 22 !== workInProgress.tag ? claimNextRetryLane() : 536870912, workInProgress.lanes |= retryQueue, workInProgressSuspendedRetryLanes |= retryQueue);
	}
	function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
		if (!isHydrating) switch (renderState.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var tailNode = renderState.tail, lastTailNode = null; null !== tailNode;) null !== tailNode.alternate && (lastTailNode = tailNode), tailNode = tailNode.sibling;
				null === lastTailNode ? hasRenderedATailFallback || null === renderState.tail ? renderState.tail = null : renderState.tail.sibling = null : lastTailNode.sibling = null;
				break;
			default:
				hasRenderedATailFallback = renderState.tail;
				for (tailNode = null; null !== hasRenderedATailFallback;) null !== hasRenderedATailFallback.alternate && (tailNode = hasRenderedATailFallback), hasRenderedATailFallback = hasRenderedATailFallback.sibling;
				null === tailNode ? renderState.tail = null : tailNode.sibling = null;
		}
	}
	function bubbleProperties(completedWork) {
		var didBailout = null !== completedWork.alternate && completedWork.alternate.child === completedWork.child, newChildLanes = 0, subtreeFlags = 0;
		if (didBailout) for (var child$113 = completedWork.child; null !== child$113;) newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags & 0x47f00000, subtreeFlags |= child$113.flags & 0x47f00000, child$113.return = completedWork, child$113 = child$113.sibling;
		else for (child$113 = completedWork.child; null !== child$113;) newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags, subtreeFlags |= child$113.flags, child$113.return = completedWork, child$113 = child$113.sibling;
		completedWork.subtreeFlags |= subtreeFlags;
		completedWork.childLanes = newChildLanes;
		return didBailout;
	}
	function completeWork(current, workInProgress, renderLanes) {
		var newProps = workInProgress.pendingProps;
		popTreeContext(workInProgress);
		switch (workInProgress.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return bubbleProperties(workInProgress), null;
			case 1: return bubbleProperties(workInProgress), null;
			case 3:
				renderLanes = workInProgress.stateNode;
				newProps = null;
				null !== current && (newProps = current.memoizedState.cache);
				workInProgress.memoizedState.cache !== newProps && (workInProgress.flags |= 2048);
				popProvider(CacheContext);
				popHostContainer();
				renderLanes.pendingContext && (renderLanes.context = renderLanes.pendingContext, renderLanes.pendingContext = null);
				if (null === current || null === current.child) popHydrationState(workInProgress) ? markUpdate(workInProgress) : null === current || current.memoizedState.isDehydrated && 0 === (workInProgress.flags & 256) || (workInProgress.flags |= 1024, upgradeHydrationErrorsToRecoverable());
				bubbleProperties(workInProgress);
				return null;
			case 26:
				var type = workInProgress.type, nextResource = workInProgress.memoizedState;
				null === current ? (markUpdate(workInProgress), null !== nextResource ? (bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, null, newProps, renderLanes))) : nextResource ? nextResource !== current.memoizedState ? (markUpdate(workInProgress), bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), workInProgress.flags &= -16777217) : (current = current.memoizedProps, current !== newProps && markUpdate(workInProgress), bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, current, newProps, renderLanes));
				return null;
			case 27:
				popHostContext(workInProgress);
				renderLanes = rootInstanceStackCursor.current;
				type = workInProgress.type;
				if (null !== current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if (!newProps) {
						if (null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
						bubbleProperties(workInProgress);
						workInProgress.subtreeFlags &= -33554433;
						return null;
					}
					current = contextStackCursor.current;
					popHydrationState(workInProgress) ? prepareToHydrateHostInstance(workInProgress, current) : (current = resolveSingletonInstance(type, newProps, renderLanes), workInProgress.stateNode = current, markUpdate(workInProgress));
				}
				bubbleProperties(workInProgress);
				workInProgress.subtreeFlags &= -33554433;
				return null;
			case 5:
				popHostContext(workInProgress);
				type = workInProgress.type;
				if (null !== current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if (!newProps) {
						if (null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
						bubbleProperties(workInProgress);
						workInProgress.subtreeFlags &= -33554433;
						return null;
					}
					nextResource = contextStackCursor.current;
					if (popHydrationState(workInProgress)) prepareToHydrateHostInstance(workInProgress, nextResource);
					else {
						var ownerDocument = getOwnerDocumentFromRootContainer(rootInstanceStackCursor.current);
						switch (nextResource) {
							case 1:
								nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
								break;
							case 2:
								nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
								break;
							default: switch (type) {
								case "svg":
									nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
									break;
								case "math":
									nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
									break;
								case "script":
									nextResource = ownerDocument.createElement("div");
									nextResource.innerHTML = "<script><\/script>";
									nextResource = nextResource.removeChild(nextResource.firstChild);
									break;
								case "select":
									nextResource = "string" === typeof newProps.is ? ownerDocument.createElement("select", { is: newProps.is }) : ownerDocument.createElement("select");
									newProps.multiple ? nextResource.multiple = !0 : newProps.size && (nextResource.size = newProps.size);
									break;
								default: nextResource = "string" === typeof newProps.is ? ownerDocument.createElement(type, { is: newProps.is }) : ownerDocument.createElement(type);
							}
						}
						nextResource[internalInstanceKey] = workInProgress;
						nextResource[internalPropsKey] = newProps;
						a: for (ownerDocument = workInProgress.child; null !== ownerDocument;) {
							if (5 === ownerDocument.tag || 6 === ownerDocument.tag) nextResource.appendChild(ownerDocument.stateNode);
							else if (4 !== ownerDocument.tag && 27 !== ownerDocument.tag && null !== ownerDocument.child) {
								ownerDocument.child.return = ownerDocument;
								ownerDocument = ownerDocument.child;
								continue;
							}
							if (ownerDocument === workInProgress) break a;
							for (; null === ownerDocument.sibling;) {
								if (null === ownerDocument.return || ownerDocument.return === workInProgress) break a;
								ownerDocument = ownerDocument.return;
							}
							ownerDocument.sibling.return = ownerDocument.return;
							ownerDocument = ownerDocument.sibling;
						}
						workInProgress.stateNode = nextResource;
						a: switch (setInitialProperties(nextResource, type, newProps), type) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								newProps = !!newProps.autoFocus;
								break a;
							case "img":
								newProps = !0;
								break a;
							default: newProps = !1;
						}
						newProps && markUpdate(workInProgress);
					}
				}
				bubbleProperties(workInProgress);
				workInProgress.subtreeFlags &= -33554433;
				preloadInstanceAndSuspendIfNeeded(workInProgress, workInProgress.type, null === current ? null : current.memoizedProps, workInProgress.pendingProps, renderLanes);
				return null;
			case 6:
				if (current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if ("string" !== typeof newProps && null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
					current = rootInstanceStackCursor.current;
					if (popHydrationState(workInProgress)) {
						current = workInProgress.stateNode;
						renderLanes = workInProgress.memoizedProps;
						newProps = null;
						type = hydrationParentFiber;
						if (null !== type) switch (type.tag) {
							case 27:
							case 5: newProps = type.memoizedProps;
						}
						current[internalInstanceKey] = workInProgress;
						current = current.nodeValue === renderLanes || null !== newProps && !0 === newProps.suppressHydrationWarning || checkForUnmatchedText(current.nodeValue, renderLanes) ? !0 : !1;
						current || throwOnHydrationMismatch(workInProgress, !0);
					} else current = getOwnerDocumentFromRootContainer(current).createTextNode(newProps), current[internalInstanceKey] = workInProgress, workInProgress.stateNode = current;
				}
				bubbleProperties(workInProgress);
				return null;
			case 31:
				renderLanes = workInProgress.memoizedState;
				if (null === current || null !== current.memoizedState) {
					newProps = popHydrationState(workInProgress);
					if (null !== renderLanes) {
						if (null === current) {
							if (!newProps) throw Error(formatProdErrorMessage(318));
							current = workInProgress.memoizedState;
							current = null !== current ? current.dehydrated : null;
							if (!current) throw Error(formatProdErrorMessage(557));
							current[internalInstanceKey] = workInProgress;
						} else resetHydrationState(), 0 === (workInProgress.flags & 128) && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
						bubbleProperties(workInProgress);
						current = !1;
					} else renderLanes = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = renderLanes), current = !0;
					if (!current) {
						if (workInProgress.flags & 256) return popSuspenseHandler(workInProgress), workInProgress;
						popSuspenseHandler(workInProgress);
						return null;
					}
					if (0 !== (workInProgress.flags & 128)) throw Error(formatProdErrorMessage(558));
				}
				bubbleProperties(workInProgress);
				return null;
			case 13:
				newProps = workInProgress.memoizedState;
				if (null === current || null !== current.memoizedState && null !== current.memoizedState.dehydrated) {
					type = popHydrationState(workInProgress);
					if (null !== newProps && null !== newProps.dehydrated) {
						if (null === current) {
							if (!type) throw Error(formatProdErrorMessage(318));
							type = workInProgress.memoizedState;
							type = null !== type ? type.dehydrated : null;
							if (!type) throw Error(formatProdErrorMessage(317));
							type[internalInstanceKey] = workInProgress;
						} else resetHydrationState(), 0 === (workInProgress.flags & 128) && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
						bubbleProperties(workInProgress);
						type = !1;
					} else type = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = type), type = !0;
					if (!type) {
						if (workInProgress.flags & 256) return popSuspenseHandler(workInProgress), workInProgress;
						popSuspenseHandler(workInProgress);
						return null;
					}
				}
				popSuspenseHandler(workInProgress);
				if (0 !== (workInProgress.flags & 128)) return workInProgress.lanes = renderLanes, workInProgress;
				renderLanes = null !== newProps;
				current = null !== current && null !== current.memoizedState;
				renderLanes && (newProps = workInProgress.child, type = null, null !== newProps.alternate && null !== newProps.alternate.memoizedState && null !== newProps.alternate.memoizedState.cachePool && (type = newProps.alternate.memoizedState.cachePool.pool), nextResource = null, null !== newProps.memoizedState && null !== newProps.memoizedState.cachePool && (nextResource = newProps.memoizedState.cachePool.pool), nextResource !== type && (newProps.flags |= 2048));
				renderLanes !== current && renderLanes && (workInProgress.child.flags |= 8192);
				scheduleRetryEffect(workInProgress, workInProgress.updateQueue);
				bubbleProperties(workInProgress);
				return null;
			case 4: return popHostContainer(), null === current && listenToAllSupportedEvents(workInProgress.stateNode.containerInfo), workInProgress.flags |= 67108864, bubbleProperties(workInProgress), null;
			case 10: return popProvider(workInProgress.type), bubbleProperties(workInProgress), null;
			case 19:
				popSuspenseListContext(workInProgress);
				newProps = workInProgress.memoizedState;
				if (null === newProps) return bubbleProperties(workInProgress), null;
				type = 0 !== (workInProgress.flags & 128);
				nextResource = newProps.rendering;
				if (null === nextResource) if (type) cutOffTailIfNeeded(newProps, !1);
				else {
					if (0 !== workInProgressRootExitStatus || null !== current && 0 !== (current.flags & 128)) for (current = workInProgress.child; null !== current;) {
						nextResource = findFirstSuspended(current);
						if (null !== nextResource) {
							workInProgress.flags |= 128;
							cutOffTailIfNeeded(newProps, !1);
							current = nextResource.updateQueue;
							workInProgress.updateQueue = current;
							scheduleRetryEffect(workInProgress, current);
							workInProgress.subtreeFlags = 0;
							current = renderLanes;
							for (renderLanes = workInProgress.child; null !== renderLanes;) resetWorkInProgress(renderLanes, current), renderLanes = renderLanes.sibling;
							pushSuspenseListContext(workInProgress, suspenseStackCursor.current & 1 | 2);
							isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount);
							return workInProgress.child;
						}
						current = current.sibling;
					}
					null !== newProps.tail && now() > workInProgressRootRenderTargetTime && (workInProgress.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress.lanes = 4194304);
				}
				else {
					if (!type) if (current = findFirstSuspended(nextResource), null !== current) {
						if (workInProgress.flags |= 128, type = !0, current = current.updateQueue, workInProgress.updateQueue = current, scheduleRetryEffect(workInProgress, current), cutOffTailIfNeeded(newProps, !0), null === newProps.tail && "collapsed" !== newProps.tailMode && "visible" !== newProps.tailMode && !nextResource.alternate && !isHydrating) return bubbleProperties(workInProgress), null;
					} else 2 * now() - newProps.renderingStartTime > workInProgressRootRenderTargetTime && 536870912 !== renderLanes && (workInProgress.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress.lanes = 4194304);
					newProps.isBackwards ? (nextResource.sibling = workInProgress.child, workInProgress.child = nextResource) : (current = newProps.last, null !== current ? current.sibling = nextResource : workInProgress.child = nextResource, newProps.last = nextResource);
				}
				if (null !== newProps.tail) {
					current = newProps.tail;
					a: {
						for (renderLanes = current; null !== renderLanes;) {
							if (null !== renderLanes.alternate) {
								renderLanes = !1;
								break a;
							}
							renderLanes = renderLanes.sibling;
						}
						renderLanes = !0;
					}
					newProps.rendering = current;
					newProps.tail = current.sibling;
					newProps.renderingStartTime = now();
					current.sibling = null;
					nextResource = suspenseStackCursor.current;
					nextResource = type ? nextResource & 1 | 2 : nextResource & 1;
					"visible" === newProps.tailMode || "collapsed" === newProps.tailMode || !renderLanes || isHydrating ? pushSuspenseListContext(workInProgress, nextResource) : (renderLanes = nextResource, push(suspenseHandlerStackCursor, workInProgress), push(suspenseStackCursor, renderLanes), null === shellBoundary && (shellBoundary = workInProgress));
					isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount);
					return current;
				}
				bubbleProperties(workInProgress);
				return null;
			case 22:
			case 23: return popSuspenseHandler(workInProgress), popHiddenContext(), newProps = null !== workInProgress.memoizedState, null !== current ? null !== current.memoizedState !== newProps && (workInProgress.flags |= 8192) : newProps && (workInProgress.flags |= 8192), newProps ? 0 !== (renderLanes & 536870912) && 0 === (workInProgress.flags & 128) && (bubbleProperties(workInProgress), workInProgress.subtreeFlags & 6 && (workInProgress.flags |= 8192)) : bubbleProperties(workInProgress), renderLanes = workInProgress.updateQueue, null !== renderLanes && scheduleRetryEffect(workInProgress, renderLanes.retryQueue), renderLanes = null, null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (renderLanes = current.memoizedState.cachePool.pool), newProps = null, null !== workInProgress.memoizedState && null !== workInProgress.memoizedState.cachePool && (newProps = workInProgress.memoizedState.cachePool.pool), newProps !== renderLanes && (workInProgress.flags |= 2048), null !== current && pop(resumedCache), null;
			case 24: return renderLanes = null, null !== current && (renderLanes = current.memoizedState.cache), workInProgress.memoizedState.cache !== renderLanes && (workInProgress.flags |= 2048), popProvider(CacheContext), bubbleProperties(workInProgress), null;
			case 25: return null;
			case 30: return workInProgress.flags |= 33554432, bubbleProperties(workInProgress), null;
		}
		throw Error(formatProdErrorMessage(156, workInProgress.tag));
	}
	function unwindWork(current, workInProgress) {
		popTreeContext(workInProgress);
		switch (workInProgress.tag) {
			case 1: return current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 3: return popProvider(CacheContext), popHostContainer(), current = workInProgress.flags, 0 !== (current & 65536) && 0 === (current & 128) ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 26:
			case 27:
			case 5: return popHostContext(workInProgress), null;
			case 31:
				if (null !== workInProgress.memoizedState) {
					popSuspenseHandler(workInProgress);
					if (null === workInProgress.alternate) throw Error(formatProdErrorMessage(340));
					resetHydrationState();
				}
				current = workInProgress.flags;
				return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 13:
				popSuspenseHandler(workInProgress);
				current = workInProgress.memoizedState;
				if (null !== current && null !== current.dehydrated) {
					if (null === workInProgress.alternate) throw Error(formatProdErrorMessage(340));
					resetHydrationState();
				}
				current = workInProgress.flags;
				return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 19: return popSuspenseListContext(workInProgress), current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, current = workInProgress.memoizedState, null !== current && (current.rendering = null, current.tail = null), workInProgress.flags |= 4, workInProgress) : null;
			case 4: return popHostContainer(), null;
			case 10: return popProvider(workInProgress.type), null;
			case 22:
			case 23: return popSuspenseHandler(workInProgress), popHiddenContext(), null !== current && pop(resumedCache), current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 24: return popProvider(CacheContext), null;
			case 25: return null;
			default: return null;
		}
	}
	function unwindInterruptedWork(current, interruptedWork) {
		popTreeContext(interruptedWork);
		switch (interruptedWork.tag) {
			case 3:
				popProvider(CacheContext);
				popHostContainer();
				break;
			case 26:
			case 27:
			case 5:
				popHostContext(interruptedWork);
				break;
			case 4:
				popHostContainer();
				break;
			case 31:
				null !== interruptedWork.memoizedState && popSuspenseHandler(interruptedWork);
				break;
			case 13:
				popSuspenseHandler(interruptedWork);
				break;
			case 19:
				popSuspenseListContext(interruptedWork);
				break;
			case 10:
				popProvider(interruptedWork.type);
				break;
			case 22:
			case 23:
				popSuspenseHandler(interruptedWork);
				popHiddenContext();
				null !== current && pop(resumedCache);
				break;
			case 24: popProvider(CacheContext);
		}
	}
	function commitHookEffectListMount(flags, finishedWork) {
		try {
			var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
			if (null !== lastEffect) {
				var firstEffect = lastEffect.next;
				updateQueue = firstEffect;
				do {
					if ((updateQueue.tag & flags) === flags) {
						lastEffect = void 0;
						var create = updateQueue.create, inst = updateQueue.inst;
						lastEffect = create();
						inst.destroy = lastEffect;
					}
					updateQueue = updateQueue.next;
				} while (updateQueue !== firstEffect);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor$jscomp$0) {
		try {
			var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
			if (null !== lastEffect) {
				var firstEffect = lastEffect.next;
				updateQueue = firstEffect;
				do {
					if ((updateQueue.tag & flags) === flags) {
						var inst = updateQueue.inst, destroy = inst.destroy;
						if (void 0 !== destroy) {
							inst.destroy = void 0;
							lastEffect = finishedWork;
							var nearestMountedAncestor = nearestMountedAncestor$jscomp$0, destroy_ = destroy;
							try {
								destroy_();
							} catch (error) {
								captureCommitPhaseError(lastEffect, nearestMountedAncestor, error);
							}
						}
					}
					updateQueue = updateQueue.next;
				} while (updateQueue !== firstEffect);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitClassCallbacks(finishedWork) {
		var updateQueue = finishedWork.updateQueue;
		if (null !== updateQueue) {
			var instance = finishedWork.stateNode;
			try {
				commitCallbacks(updateQueue, instance);
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
		}
	}
	function safelyCallComponentWillUnmount(current, nearestMountedAncestor, instance) {
		instance.props = resolveClassComponentProps(current.type, current.memoizedProps);
		instance.state = current.memoizedState;
		try {
			instance.componentWillUnmount();
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		}
	}
	function safelyAttachRef(current, nearestMountedAncestor) {
		try {
			var ref = current.ref;
			if (null !== ref) {
				switch (current.tag) {
					case 26:
					case 27:
					case 5:
						var instanceToUse = current.stateNode;
						break;
					case 30:
						var instance = current.stateNode, name = getViewTransitionName(current.memoizedProps, instance);
						if (null === instance.ref || instance.ref.name !== name) instance.ref = createViewTransitionInstance(name);
						instanceToUse = instance.ref;
						break;
					case 7:
						if (null === current.stateNode) {
							var fragmentInstance = new FragmentInstance(current);
							traverseVisibleInstancesAndTextInstances(current.child, !1, addFragmentHandleToFiber, fragmentInstance, void 0, void 0);
							current.stateNode = fragmentInstance;
						}
						instanceToUse = current.stateNode;
						break;
					default: instanceToUse = current.stateNode;
				}
				"function" === typeof ref ? current.refCleanup = ref(instanceToUse) : ref.current = instanceToUse;
			}
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		}
	}
	function safelyDetachRef(current, nearestMountedAncestor) {
		var ref = current.ref, refCleanup = current.refCleanup;
		if (null !== ref) if ("function" === typeof refCleanup) try {
			refCleanup();
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		} finally {
			current.refCleanup = null, current = current.alternate, null != current && (current.refCleanup = null);
		}
		else if ("function" === typeof ref) try {
			ref(null);
		} catch (error$148) {
			captureCommitPhaseError(current, nearestMountedAncestor, error$148);
		}
		else ref.current = null;
	}
	function commitNewChildToFragmentInstances(fiber, parentFragmentInstances) {
		if ((5 === fiber.tag || 27 === fiber.tag || 6 === fiber.tag) && null === fiber.alternate && null !== parentFragmentInstances) for (var i = 0; i < parentFragmentInstances.length; i++) commitNewChildToFragmentInstance(fiber.stateNode, parentFragmentInstances[i]);
	}
	function commitFragmentInstanceInsertionEffects(fiber) {
		for (var parent = fiber.return; null !== parent;) {
			isFragmentInstanceParent(parent) && commitNewChildToFragmentInstance(fiber.stateNode, parent.stateNode);
			if (isFragmentInstanceHostBoundary(parent)) break;
			parent = parent.return;
		}
	}
	function commitFragmentInstanceDeletionEffects(fiber) {
		for (var parent = fiber.return; null !== parent;) {
			isFragmentInstanceParent(parent) && deleteChildFromFragmentInstance(fiber.stateNode, parent.stateNode);
			if (isFragmentInstanceHostBoundary(parent)) break;
			parent = parent.return;
		}
	}
	function isFragmentInstanceHostBoundary(fiber) {
		return 5 === fiber.tag || 3 === fiber.tag || 27 === fiber.tag;
	}
	function isFragmentInstanceParent(fiber) {
		return fiber && 7 === fiber.tag && null !== fiber.stateNode;
	}
	function commitHostMount(finishedWork) {
		var type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
		try {
			a: switch (type) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					props.autoFocus && instance.focus();
					break a;
				case "img": props.src ? instance.src = props.src : props.srcSet && (instance.srcset = props.srcSet);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitHostUpdate(finishedWork, newProps, oldProps) {
		try {
			var domElement = finishedWork.stateNode;
			updateProperties(domElement, finishedWork.type, oldProps, newProps);
			domElement[internalPropsKey] = newProps;
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function isHostParent(fiber) {
		return 5 === fiber.tag || 3 === fiber.tag || 26 === fiber.tag || 27 === fiber.tag && isSingletonScope(fiber.type) || 4 === fiber.tag;
	}
	function getHostSibling(fiber) {
		a: for (;;) {
			for (; null === fiber.sibling;) {
				if (null === fiber.return || isHostParent(fiber.return)) return null;
				fiber = fiber.return;
			}
			fiber.sibling.return = fiber.return;
			for (fiber = fiber.sibling; 5 !== fiber.tag && 6 !== fiber.tag && 18 !== fiber.tag;) {
				if (27 === fiber.tag && isSingletonScope(fiber.type)) continue a;
				if (fiber.flags & 2) continue a;
				if (null === fiber.child || 4 === fiber.tag) continue a;
				else fiber.child.return = fiber, fiber = fiber.child;
			}
			if (!(fiber.flags & 2)) return fiber.stateNode;
		}
	}
	function insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances) {
		var tag = node.tag;
		if (5 === tag || 6 === tag) tag = node.stateNode, before ? (9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent).insertBefore(tag, before) : (before = 9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent, before.appendChild(tag), parent = parent._reactRootContainer, null !== parent && void 0 !== parent || null !== before.onclick || (before.onclick = noop$1)), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = !0;
		else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode, before = null)), node = node.child, null !== node)) for (insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances), node = node.sibling; null !== node;) insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances), node = node.sibling;
	}
	function insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances) {
		var tag = node.tag;
		if (5 === tag || 6 === tag) tag = node.stateNode, before ? parent.insertBefore(tag, before) : parent.appendChild(tag), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = !0;
		else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode)), node = node.child, null !== node)) for (insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances), node = node.sibling; null !== node;) insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances), node = node.sibling;
	}
	function commitHostSingletonAcquisition(finishedWork) {
		var singleton = finishedWork.stateNode, props = finishedWork.memoizedProps;
		try {
			for (var type = finishedWork.type, attributes = singleton.attributes; attributes.length;) singleton.removeAttributeNode(attributes[0]);
			setInitialProperties(singleton, type, props);
			singleton[internalInstanceKey] = finishedWork;
			singleton[internalPropsKey] = props;
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	var shouldStartViewTransition = !1, appearingViewTransitions = null;
	function trackEnterViewTransitions(placement) {
		if (30 === placement.tag || 0 !== (placement.subtreeFlags & 33554432)) shouldStartViewTransition = !0;
	}
	var viewTransitionCancelableChildren = null;
	function pushViewTransitionCancelableScope() {
		var prevChildren = viewTransitionCancelableChildren;
		viewTransitionCancelableChildren = null;
		return prevChildren;
	}
	var viewTransitionHostInstanceIdx = 0;
	function applyViewTransitionToHostInstances(fiber, name, className, collectMeasurements, stopAtNestedViewTransitions) {
		viewTransitionHostInstanceIdx = 0;
		return applyViewTransitionToHostInstancesRecursive(fiber.child, name, className, collectMeasurements, stopAtNestedViewTransitions);
	}
	function applyViewTransitionToHostInstancesRecursive(child, name, className, collectMeasurements, stopAtNestedViewTransitions) {
		for (var inViewport = !1; null !== child;) {
			if (5 === child.tag) {
				var instance = child.stateNode;
				if (null !== collectMeasurements) {
					var measurement = measureInstance(instance);
					collectMeasurements.push(measurement);
					measurement.view && (inViewport = !0);
				} else inViewport || measureInstance(instance).view && (inViewport = !0);
				shouldStartViewTransition = !0;
				applyViewTransitionName(instance, 0 === viewTransitionHostInstanceIdx ? name : name + "_" + viewTransitionHostInstanceIdx, className);
				viewTransitionHostInstanceIdx++;
			} else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions || applyViewTransitionToHostInstancesRecursive(child.child, name, className, collectMeasurements, stopAtNestedViewTransitions) && (inViewport = !0);
			child = child.sibling;
		}
		return inViewport;
	}
	function restoreViewTransitionOnHostInstances(child, stopAtNestedViewTransitions) {
		for (; null !== child;) {
			if (5 === child.tag) restoreViewTransitionName(child.stateNode, child.memoizedProps);
			else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions || restoreViewTransitionOnHostInstances(child.child, stopAtNestedViewTransitions);
			child = child.sibling;
		}
	}
	function commitAppearingPairViewTransitions(placement) {
		if (0 !== (placement.subtreeFlags & 18874368)) for (placement = placement.child; null !== placement;) {
			if (22 !== placement.tag || null === placement.memoizedState) {
				if (commitAppearingPairViewTransitions(placement), 30 === placement.tag && 0 !== (placement.flags & 18874368) && placement.stateNode.paired) {
					var props = placement.memoizedProps;
					if (null == props.name || "auto" === props.name) throw Error(formatProdErrorMessage(544));
					var name = props.name;
					props = getViewTransitionClassName(props.default, props.share);
					"none" !== props && (applyViewTransitionToHostInstances(placement, name, props, null, !1) || restoreViewTransitionOnHostInstances(placement.child, !1));
				}
			}
			placement = placement.sibling;
		}
	}
	function commitEnterViewTransitions(placement, gesture) {
		if (30 === placement.tag) {
			var state = placement.stateNode, props = placement.memoizedProps, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, state.paired ? props.share : props.enter);
			"none" !== className ? applyViewTransitionToHostInstances(placement, name, className, null, !1) ? (commitAppearingPairViewTransitions(placement), state.paired || gesture || scheduleViewTransitionEvent(placement, props.onEnter)) : restoreViewTransitionOnHostInstances(placement.child, !1) : commitAppearingPairViewTransitions(placement);
		} else if (0 !== (placement.subtreeFlags & 33554432)) for (placement = placement.child; null !== placement;) commitEnterViewTransitions(placement, gesture), placement = placement.sibling;
		else commitAppearingPairViewTransitions(placement);
	}
	function commitDeletedPairViewTransitions(deletion) {
		if (null !== appearingViewTransitions && 0 !== appearingViewTransitions.size) {
			var pairs = appearingViewTransitions;
			if (0 !== (deletion.subtreeFlags & 18874368)) for (deletion = deletion.child; null !== deletion;) {
				if (22 !== deletion.tag || null === deletion.memoizedState) {
					if (30 === deletion.tag && 0 !== (deletion.flags & 18874368)) {
						var props = deletion.memoizedProps, name = props.name;
						if (null != name && "auto" !== name) {
							var pair = pairs.get(name);
							if (void 0 !== pair) {
								var className = getViewTransitionClassName(props.default, props.share);
								"none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, !1) ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, scheduleViewTransitionEvent(deletion, props.onShare)) : restoreViewTransitionOnHostInstances(deletion.child, !1));
								pairs.delete(name);
								if (0 === pairs.size) break;
							}
						}
					}
					commitDeletedPairViewTransitions(deletion);
				}
				deletion = deletion.sibling;
			}
		}
	}
	function commitExitViewTransitions(deletion) {
		if (30 === deletion.tag) {
			var props = deletion.memoizedProps, name = getViewTransitionName(props, deletion.stateNode), pair = null !== appearingViewTransitions ? appearingViewTransitions.get(name) : void 0, className = getViewTransitionClassName(props.default, void 0 !== pair ? props.share : props.exit);
			"none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, !1) ? void 0 !== pair ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, appearingViewTransitions.delete(name), scheduleViewTransitionEvent(deletion, props.onShare)) : scheduleViewTransitionEvent(deletion, props.onExit) : restoreViewTransitionOnHostInstances(deletion.child, !1));
			null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
		} else if (0 !== (deletion.subtreeFlags & 33554432)) for (deletion = deletion.child; null !== deletion;) commitExitViewTransitions(deletion), deletion = deletion.sibling;
		else null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
	}
	function commitNestedViewTransitions(changedParent) {
		for (changedParent = changedParent.child; null !== changedParent;) {
			if (30 === changedParent.tag) {
				var props = changedParent.memoizedProps, name = getViewTransitionName(props, changedParent.stateNode);
				props = getViewTransitionClassName(props.default, props.update);
				changedParent.flags &= -5;
				"none" !== props && applyViewTransitionToHostInstances(changedParent, name, props, changedParent.memoizedState = [], !1);
			} else 0 !== (changedParent.subtreeFlags & 33554432) && commitNestedViewTransitions(changedParent);
			changedParent = changedParent.sibling;
		}
	}
	function restorePairedViewTransitions(parent) {
		if (0 !== (parent.subtreeFlags & 18874368)) for (parent = parent.child; null !== parent;) {
			if (22 !== parent.tag || null === parent.memoizedState) {
				if (30 === parent.tag && 0 !== (parent.flags & 18874368)) {
					var instance = parent.stateNode;
					null !== instance.paired && (instance.paired = null, restoreViewTransitionOnHostInstances(parent.child, !1));
				}
				restorePairedViewTransitions(parent);
			}
			parent = parent.sibling;
		}
	}
	function restoreEnterOrExitViewTransitions(fiber) {
		if (30 === fiber.tag) fiber.stateNode.paired = null, restoreViewTransitionOnHostInstances(fiber.child, !1), restorePairedViewTransitions(fiber);
		else if (0 !== (fiber.subtreeFlags & 33554432)) for (fiber = fiber.child; null !== fiber;) restoreEnterOrExitViewTransitions(fiber), fiber = fiber.sibling;
		else restorePairedViewTransitions(fiber);
	}
	function restoreNestedViewTransitions(changedParent) {
		for (changedParent = changedParent.child; null !== changedParent;) 30 === changedParent.tag ? restoreViewTransitionOnHostInstances(changedParent.child, !1) : 0 !== (changedParent.subtreeFlags & 33554432) && restoreNestedViewTransitions(changedParent), changedParent = changedParent.sibling;
	}
	function measureViewTransitionHostInstancesRecursive(parentViewTransition, child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) {
		for (var inViewport = !1; null !== child;) {
			if (5 === child.tag) {
				var instance = child.stateNode;
				if (null !== previousMeasurements && viewTransitionHostInstanceIdx < previousMeasurements.length) {
					var previousMeasurement = previousMeasurements[viewTransitionHostInstanceIdx], nextMeasurement = measureInstance(instance);
					if (previousMeasurement.view || nextMeasurement.view) inViewport = !0;
					var JSCompiler_temp;
					if (JSCompiler_temp = 0 === (parentViewTransition.flags & 4)) if (nextMeasurement.clip) JSCompiler_temp = !0;
					else {
						JSCompiler_temp = previousMeasurement.rect;
						var newRect = nextMeasurement.rect;
						JSCompiler_temp = JSCompiler_temp.y !== newRect.y || JSCompiler_temp.x !== newRect.x || JSCompiler_temp.height !== newRect.height || JSCompiler_temp.width !== newRect.width;
					}
					JSCompiler_temp && (parentViewTransition.flags |= 4);
					nextMeasurement.abs ? nextMeasurement = !previousMeasurement.abs : (previousMeasurement = previousMeasurement.rect, nextMeasurement = nextMeasurement.rect, nextMeasurement = previousMeasurement.height !== nextMeasurement.height || previousMeasurement.width !== nextMeasurement.width);
					nextMeasurement && (parentViewTransition.flags |= 32);
				} else parentViewTransition.flags |= 32;
				0 !== (parentViewTransition.flags & 4) && applyViewTransitionName(instance, 0 === viewTransitionHostInstanceIdx ? newName : newName + "_" + viewTransitionHostInstanceIdx, className);
				inViewport && 0 !== (parentViewTransition.flags & 4) || (null === viewTransitionCancelableChildren && (viewTransitionCancelableChildren = []), viewTransitionCancelableChildren.push(instance, 0 === viewTransitionHostInstanceIdx ? oldName : oldName + "_" + viewTransitionHostInstanceIdx, child.memoizedProps));
				viewTransitionHostInstanceIdx++;
			} else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions ? parentViewTransition.flags |= child.flags & 32 : measureViewTransitionHostInstancesRecursive(parentViewTransition, child.child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) && (inViewport = !0);
			child = child.sibling;
		}
		return inViewport;
	}
	function measureNestedViewTransitions(changedParent, gesture) {
		for (changedParent = changedParent.child; null !== changedParent;) {
			if (30 === changedParent.tag) {
				var props = changedParent.memoizedProps, state = changedParent.stateNode, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, props.update);
				if (gesture) {
					state = state.clones;
					var previousMeasurements = null === state ? null : state.map(measureClonedInstance);
				} else previousMeasurements = changedParent.memoizedState, changedParent.memoizedState = null;
				state = changedParent;
				var child = changedParent.child;
				viewTransitionHostInstanceIdx = 0;
				name = measureViewTransitionHostInstancesRecursive(state, child, name, name, className, previousMeasurements, !1);
				0 !== (changedParent.flags & 4) && name && (gesture || scheduleViewTransitionEvent(changedParent, props.onUpdate));
			} else 0 !== (changedParent.subtreeFlags & 33554432) && measureNestedViewTransitions(changedParent, gesture);
			changedParent = changedParent.sibling;
		}
	}
	var offscreenSubtreeIsHidden = !1, offscreenSubtreeWasHidden = !1, offscreenDirectParentIsHidden = !1, needsFormReset = !1, PossiblyWeakSet = "function" === typeof WeakSet ? WeakSet : Set, nextEffect = null, viewTransitionContextChanged = !1, inUpdateViewTransition = !1, rootViewTransitionAffected = !1, rootViewTransitionNameCanceled = !1;
	function commitBeforeMutationEffects(root, firstChild, committedLanes) {
		root = root.containerInfo;
		eventsEnabled = _enabled;
		root = getActiveElementDeep(root);
		if (hasSelectionCapabilities(root)) {
			if ("selectionStart" in root) var JSCompiler_temp = {
				start: root.selectionStart,
				end: root.selectionEnd
			};
			else a: {
				JSCompiler_temp = (JSCompiler_temp = root.ownerDocument) && JSCompiler_temp.defaultView || window;
				var selection = JSCompiler_temp.getSelection && JSCompiler_temp.getSelection();
				if (selection && 0 !== selection.rangeCount) {
					JSCompiler_temp = selection.anchorNode;
					var anchorOffset = selection.anchorOffset, focusNode = selection.focusNode;
					selection = selection.focusOffset;
					try {
						JSCompiler_temp.nodeType, focusNode.nodeType;
					} catch (e$21) {
						JSCompiler_temp = null;
						break a;
					}
					var length = 0, start = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = root, parentNode = null;
					b: for (;;) {
						for (var next;;) {
							node !== JSCompiler_temp || 0 !== anchorOffset && 3 !== node.nodeType || (start = length + anchorOffset);
							node !== focusNode || 0 !== selection && 3 !== node.nodeType || (end = length + selection);
							3 === node.nodeType && (length += node.nodeValue.length);
							if (null === (next = node.firstChild)) break;
							parentNode = node;
							node = next;
						}
						for (;;) {
							if (node === root) break b;
							parentNode === JSCompiler_temp && ++indexWithinAnchor === anchorOffset && (start = length);
							parentNode === focusNode && ++indexWithinFocus === selection && (end = length);
							if (null !== (next = node.nextSibling)) break;
							node = parentNode;
							parentNode = node.parentNode;
						}
						node = next;
					}
					JSCompiler_temp = -1 === start || -1 === end ? null : {
						start,
						end
					};
				} else JSCompiler_temp = null;
			}
			JSCompiler_temp = JSCompiler_temp || {
				start: 0,
				end: 0
			};
		} else JSCompiler_temp = null;
		selectionInformation = {
			focusedElem: root,
			selectionRange: JSCompiler_temp
		};
		_enabled = !1;
		committedLanes = (committedLanes & 335544064) === committedLanes;
		nextEffect = firstChild;
		for (firstChild = committedLanes ? 9270 : 1024; null !== nextEffect;) {
			root = nextEffect;
			if (committedLanes && (JSCompiler_temp = root.deletions, null !== JSCompiler_temp)) for (anchorOffset = 0; anchorOffset < JSCompiler_temp.length; anchorOffset++) committedLanes && commitExitViewTransitions(JSCompiler_temp[anchorOffset]);
			if (null === root.alternate && 0 !== (root.flags & 2)) committedLanes && trackEnterViewTransitions(root), commitBeforeMutationEffects_complete(committedLanes);
			else {
				if (22 === root.tag) {
					if (JSCompiler_temp = root.alternate, null !== root.memoizedState) {
						null !== JSCompiler_temp && null === JSCompiler_temp.memoizedState && committedLanes && commitExitViewTransitions(JSCompiler_temp);
						commitBeforeMutationEffects_complete(committedLanes);
						continue;
					} else if (null !== JSCompiler_temp && null !== JSCompiler_temp.memoizedState) {
						committedLanes && trackEnterViewTransitions(root);
						commitBeforeMutationEffects_complete(committedLanes);
						continue;
					}
				}
				JSCompiler_temp = root.child;
				0 !== (root.subtreeFlags & firstChild) && null !== JSCompiler_temp ? (JSCompiler_temp.return = root, nextEffect = JSCompiler_temp) : (committedLanes && commitNestedViewTransitions(root), commitBeforeMutationEffects_complete(committedLanes));
			}
		}
		appearingViewTransitions = null;
	}
	function commitBeforeMutationEffects_complete(isViewTransitionEligible$jscomp$0) {
		for (; null !== nextEffect;) {
			var fiber = nextEffect, isViewTransitionEligible = isViewTransitionEligible$jscomp$0, current = fiber.alternate, flags = fiber.flags;
			switch (fiber.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (0 !== (flags & 1024) && null !== current) {
						isViewTransitionEligible = void 0;
						flags = current.memoizedProps;
						current = current.memoizedState;
						var instance = fiber.stateNode;
						try {
							var resolvedPrevProps = resolveClassComponentProps(fiber.type, flags);
							isViewTransitionEligible = instance.getSnapshotBeforeUpdate(resolvedPrevProps, current);
							instance.__reactInternalSnapshotBeforeUpdate = isViewTransitionEligible;
						} catch (error) {
							captureCommitPhaseError(fiber, fiber.return, error);
						}
					}
					break;
				case 3:
					if (0 !== (flags & 1024)) {
						if (current = fiber.stateNode.containerInfo, isViewTransitionEligible = current.nodeType, 9 === isViewTransitionEligible) clearContainerSparingly(current);
						else if (1 === isViewTransitionEligible) switch (current.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								clearContainerSparingly(current);
								break;
							default: current.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					isViewTransitionEligible && null !== current && (isViewTransitionEligible = getViewTransitionName(current.memoizedProps, current.stateNode), flags = fiber.memoizedProps, flags = getViewTransitionClassName(flags.default, flags.update), "none" !== flags && applyViewTransitionToHostInstances(current, isViewTransitionEligible, flags, current.memoizedState = [], !0));
					break;
				default: if (0 !== (flags & 1024)) throw Error(formatProdErrorMessage(163));
			}
			current = fiber.sibling;
			if (null !== current) {
				current.return = fiber.return;
				nextEffect = current;
				break;
			}
			nextEffect = fiber.return;
		}
	}
	function commitLayoutEffectOnFiber(finishedRoot, current, finishedWork) {
		var flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitHookEffectListMount(5, finishedWork);
				break;
			case 1:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				if (flags & 4) if (finishedRoot = finishedWork.stateNode, null === current) try {
					finishedRoot.componentDidMount();
				} catch (error) {
					captureCommitPhaseError(finishedWork, finishedWork.return, error);
				}
				else {
					var prevProps = resolveClassComponentProps(finishedWork.type, current.memoizedProps);
					current = current.memoizedState;
					try {
						finishedRoot.componentDidUpdate(prevProps, current, finishedRoot.__reactInternalSnapshotBeforeUpdate);
					} catch (error$146) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error$146);
					}
				}
				flags & 64 && commitClassCallbacks(finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 3:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				if (flags & 64 && (finishedRoot = finishedWork.updateQueue, null !== finishedRoot)) {
					current = null;
					if (null !== finishedWork.child) switch (finishedWork.child.tag) {
						case 27:
						case 5:
							current = finishedWork.child.stateNode;
							break;
						case 1: current = finishedWork.child.stateNode;
					}
					try {
						commitCallbacks(finishedRoot, current);
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				break;
			case 27: null === current && flags & 4 && commitHostSingletonAcquisition(finishedWork);
			case 26:
			case 5:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				null === current && flags & 4 && commitHostMount(finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 12:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				break;
			case 31:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
				break;
			case 13:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
				flags & 64 && (finishedRoot = finishedWork.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot && (finishedWork = retryDehydratedSuspenseBoundary.bind(null, finishedWork), registerSuspenseInstanceRetry(finishedRoot, finishedWork))));
				break;
			case 22:
				flags = null !== finishedWork.memoizedState || offscreenSubtreeIsHidden;
				if (!flags) {
					var newOffscreenSubtreeWasHidden = null !== current && null !== current.memoizedState || offscreenSubtreeWasHidden;
					current = offscreenSubtreeIsHidden;
					prevProps = offscreenSubtreeWasHidden;
					offscreenSubtreeIsHidden = flags;
					(offscreenSubtreeWasHidden = newOffscreenSubtreeWasHidden) && !prevProps ? (flags = 2, 0 !== (finishedWork.subtreeFlags & 8772) && (flags |= 1), recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, flags)) : recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
					offscreenSubtreeIsHidden = current;
					offscreenSubtreeWasHidden = prevProps;
				}
				break;
			case 30:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 7: flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
			default: recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
		}
	}
	function hideOrUnhideAllChildren(parentFiber, isHidden) {
		for (parentFiber = parentFiber.child; null !== parentFiber;) hideOrUnhideAllChildrenOnFiber(parentFiber, isHidden), parentFiber = parentFiber.sibling;
	}
	function hideOrUnhideAllChildrenOnFiber(fiber, isHidden) {
		switch (fiber.tag) {
			case 5:
			case 26:
				try {
					var instance = fiber.stateNode;
					if (isHidden) {
						var style = instance.style;
						"function" === typeof style.setProperty ? style.setProperty("display", "none", "important") : style.display = "none";
					} else {
						var instance$jscomp$0 = fiber.stateNode, styleProp = fiber.memoizedProps.style, display = void 0 !== styleProp && null !== styleProp && styleProp.hasOwnProperty("display") ? styleProp.display : null;
						instance$jscomp$0.style.display = null == display || "boolean" === typeof display ? "" : ("" + display).trim();
					}
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				hideOrUnhideNearestPortals(fiber, isHidden);
				break;
			case 6:
				try {
					fiber.stateNode.nodeValue = isHidden ? "" : fiber.memoizedProps, viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				break;
			case 18:
				try {
					var instance$jscomp$1 = fiber.stateNode;
					isHidden ? hideOrUnhideDehydratedBoundary(instance$jscomp$1, !0) : hideOrUnhideDehydratedBoundary(fiber.stateNode, !1);
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				break;
			case 22:
			case 23:
				null === fiber.memoizedState && hideOrUnhideAllChildren(fiber, isHidden);
				break;
			default: hideOrUnhideAllChildren(fiber, isHidden);
		}
	}
	function hideOrUnhideNearestPortals(parentFiber, isHidden$jscomp$0) {
		if (parentFiber.subtreeFlags & 67108864) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			a: {
				var fiber = parentFiber, isHidden = isHidden$jscomp$0;
				switch (fiber.tag) {
					case 4:
						hideOrUnhideAllChildrenOnFiber(fiber, isHidden);
						break a;
					case 22:
						null === fiber.memoizedState && hideOrUnhideNearestPortals(fiber, isHidden);
						break a;
					default: hideOrUnhideNearestPortals(fiber, isHidden);
				}
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function detachFiberAfterEffects(fiber) {
		var alternate = fiber.alternate;
		null !== alternate && (fiber.alternate = null, detachFiberAfterEffects(alternate));
		fiber.child = null;
		fiber.deletions = null;
		fiber.sibling = null;
		5 === fiber.tag && (alternate = fiber.stateNode, null !== alternate && detachDeletedInstance(alternate));
		fiber.stateNode = null;
		fiber.return = null;
		fiber.dependencies = null;
		fiber.memoizedProps = null;
		fiber.memoizedState = null;
		fiber.pendingProps = null;
		fiber.stateNode = null;
		fiber.updateQueue = null;
	}
	var hostParent = null, hostParentIsContainer = !1;
	function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent) {
		for (parent = parent.child; null !== parent;) commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, parent), parent = parent.sibling;
	}
	function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
		if (injectedHook && "function" === typeof injectedHook.onCommitFiberUnmount) try {
			injectedHook.onCommitFiberUnmount(rendererID, deletedFiber);
		} catch (err) {}
		switch (deletedFiber.tag) {
			case 26:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				deletedFiber.memoizedState ? deletedFiber.memoizedState.count-- : deletedFiber.stateNode && !offscreenSubtreeWasHidden && (deletedFiber = deletedFiber.stateNode, deletedFiber.parentNode.removeChild(deletedFiber));
				break;
			case 27:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				commitFragmentInstanceDeletionEffects(deletedFiber);
				var prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
				isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = !1);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				releaseSingletonInstance(deletedFiber.stateNode, deletedFiber.type, deletedFiber.memoizedProps);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				break;
			case 5: offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), commitFragmentInstanceDeletionEffects(deletedFiber);
			case 6:
				6 === deletedFiber.tag && commitFragmentInstanceDeletionEffects(deletedFiber);
				prevHostParent = hostParent;
				prevHostParentIsContainer = hostParentIsContainer;
				hostParent = null;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				if (null !== hostParent) if (hostParentIsContainer) try {
					(9 === hostParent.nodeType ? hostParent.body : "HTML" === hostParent.nodeName ? hostParent.ownerDocument.body : hostParent).removeChild(deletedFiber.stateNode), viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
				}
				else try {
					hostParent.removeChild(deletedFiber.stateNode), viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
				}
				break;
			case 18:
				null !== hostParent && (hostParentIsContainer ? (finishedRoot = hostParent, clearHydrationBoundary(9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, deletedFiber.stateNode), retryIfBlockedOn(finishedRoot)) : clearHydrationBoundary(hostParent, deletedFiber.stateNode));
				break;
			case 4:
				prevHostParent = hostParent;
				prevHostParentIsContainer = hostParentIsContainer;
				hostParent = deletedFiber.stateNode.containerInfo;
				hostParentIsContainer = !0;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				commitHookEffectListUnmount(2, deletedFiber, nearestMountedAncestor);
				offscreenSubtreeWasHidden || commitHookEffectListUnmount(4, deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 1:
				offscreenSubtreeWasHidden || (safelyDetachRef(deletedFiber, nearestMountedAncestor), prevHostParent = deletedFiber.stateNode, "function" === typeof prevHostParent.componentWillUnmount && safelyCallComponentWillUnmount(deletedFiber, nearestMountedAncestor, prevHostParent));
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 21:
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 22:
				offscreenSubtreeWasHidden = (prevHostParent = offscreenSubtreeWasHidden) || null !== deletedFiber.memoizedState;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				offscreenSubtreeWasHidden = prevHostParent;
				break;
			case 30:
				safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 7:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			default: recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
		}
	}
	function commitActivityHydrationCallbacks(finishedRoot, finishedWork) {
		if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot))) {
			finishedRoot = finishedRoot.dehydrated;
			try {
				retryIfBlockedOn(finishedRoot);
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
		}
	}
	function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
		if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot)))) try {
			retryIfBlockedOn(finishedRoot);
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function getRetryCache(finishedWork) {
		switch (finishedWork.tag) {
			case 31:
			case 13:
			case 19:
				var retryCache = finishedWork.stateNode;
				null === retryCache && (retryCache = finishedWork.stateNode = new PossiblyWeakSet());
				return retryCache;
			case 22: return finishedWork = finishedWork.stateNode, retryCache = finishedWork._retryCache, null === retryCache && (retryCache = finishedWork._retryCache = new PossiblyWeakSet()), retryCache;
			default: throw Error(formatProdErrorMessage(435, finishedWork.tag));
		}
	}
	function attachSuspenseRetryListeners(finishedWork, wakeables) {
		var retryCache = getRetryCache(finishedWork);
		wakeables.forEach(function(wakeable) {
			if (!retryCache.has(wakeable)) {
				retryCache.add(wakeable);
				var retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
				wakeable.then(retry, retry);
			}
		});
	}
	function recursivelyTraverseMutationEffects(root$jscomp$0, parentFiber, lanes) {
		var deletions = parentFiber.deletions;
		if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
			var childToDelete = deletions[i], root = root$jscomp$0, returnFiber = parentFiber, parent = returnFiber;
			a: for (; null !== parent;) {
				switch (parent.tag) {
					case 27:
						if (isSingletonScope(parent.type)) {
							hostParent = parent.stateNode;
							hostParentIsContainer = !1;
							break a;
						}
						break;
					case 5:
						hostParent = parent.stateNode;
						hostParentIsContainer = !1;
						break a;
					case 3:
					case 4:
						hostParent = parent.stateNode.containerInfo;
						hostParentIsContainer = !0;
						break a;
				}
				parent = parent.return;
			}
			if (null === hostParent) throw Error(formatProdErrorMessage(160));
			commitDeletionEffectsOnFiber(root, returnFiber, childToDelete);
			hostParent = null;
			hostParentIsContainer = !1;
			root = childToDelete.alternate;
			null !== root && (root.return = null);
			childToDelete.return = null;
		}
		if (parentFiber.subtreeFlags & 13886) for (parentFiber = parentFiber.child; null !== parentFiber;) commitMutationEffectsOnFiber(parentFiber, root$jscomp$0, lanes), parentFiber = parentFiber.sibling;
	}
	var currentHoistableRoot = null;
	function commitMutationEffectsOnFiber(finishedWork, root, lanes) {
		var current = finishedWork.alternate, flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (flags & 4 && (current = finishedWork.updateQueue, current = null !== current ? current.events : null, null !== current)) for (var ii = 0; ii < current.length; ii++) {
					var _eventPayloads$ii2 = current[ii];
					_eventPayloads$ii2.ref.impl = _eventPayloads$ii2.nextImpl;
				}
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (commitHookEffectListUnmount(3, finishedWork, finishedWork.return), commitHookEffectListMount(3, finishedWork), commitHookEffectListUnmount(5, finishedWork, finishedWork.return));
				break;
			case 1:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				flags & 64 && offscreenSubtreeIsHidden && (finishedWork = finishedWork.updateQueue, null !== finishedWork && (root = finishedWork.callbacks, null !== root && (lanes = finishedWork.shared.hiddenCallbacks, finishedWork.shared.hiddenCallbacks = null === lanes ? root : lanes.concat(root))));
				break;
			case 26:
				ii = currentHoistableRoot;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				if (flags & 4) if (flags = null !== current ? current.memoizedState : null, lanes = finishedWork.memoizedState, null === current) if (null === lanes) if (null === finishedWork.stateNode) if (offscreenSubtreeIsHidden) finishedWork.stateNode = createHoistableInstance(finishedWork.type, finishedWork.memoizedProps, root.containerInfo, finishedWork);
				else {
					a: {
						root = finishedWork.type;
						lanes = finishedWork.memoizedProps;
						flags = ii.ownerDocument || ii;
						b: switch (root) {
							case "title":
								current = flags.getElementsByTagName("title")[0];
								if (!current || current[internalHoistableMarker] || current[internalInstanceKey] || "http://www.w3.org/2000/svg" === current.namespaceURI || current.hasAttribute("itemprop")) current = flags.createElement(root), flags.head.insertBefore(current, flags.querySelector("head > title"));
								setInitialProperties(current, root, lanes);
								current[internalInstanceKey] = finishedWork;
								markNodeAsHoistable(current);
								root = current;
								break a;
							case "link":
								if (ii = getHydratableHoistableCache("link", "href", flags).get(root + (lanes.href || ""))) {
									for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++) if (current = ii[_eventPayloads$ii2], current.getAttribute("href") === (null == lanes.href || "" === lanes.href ? null : lanes.href) && current.getAttribute("rel") === (null == lanes.rel ? null : lanes.rel) && current.getAttribute("title") === (null == lanes.title ? null : lanes.title) && current.getAttribute("crossorigin") === (null == lanes.crossOrigin ? null : lanes.crossOrigin)) {
										ii.splice(_eventPayloads$ii2, 1);
										break b;
									}
								}
								current = flags.createElement(root);
								setInitialProperties(current, root, lanes);
								flags.head.appendChild(current);
								break;
							case "meta":
								if (ii = getHydratableHoistableCache("meta", "content", flags).get(root + (lanes.content || ""))) {
									for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++) if (current = ii[_eventPayloads$ii2], current.getAttribute("content") === (null == lanes.content ? null : "" + lanes.content) && current.getAttribute("name") === (null == lanes.name ? null : lanes.name) && current.getAttribute("property") === (null == lanes.property ? null : lanes.property) && current.getAttribute("http-equiv") === (null == lanes.httpEquiv ? null : lanes.httpEquiv) && current.getAttribute("charset") === (null == lanes.charSet ? null : lanes.charSet)) {
										ii.splice(_eventPayloads$ii2, 1);
										break b;
									}
								}
								current = flags.createElement(root);
								setInitialProperties(current, root, lanes);
								flags.head.appendChild(current);
								break;
							default: throw Error(formatProdErrorMessage(468, root));
						}
						current[internalInstanceKey] = finishedWork;
						markNodeAsHoistable(current);
						root = current;
					}
					finishedWork.stateNode = root;
				}
				else offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode);
				else finishedWork.stateNode = acquireResource(ii, lanes, finishedWork.memoizedProps);
				else flags !== lanes ? (null === flags ? (root = current.stateNode, null === root || offscreenSubtreeWasHidden || root.parentNode.removeChild(root)) : flags.count--, null === lanes ? offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode) : acquireResource(ii, lanes, finishedWork.memoizedProps)) : null === lanes && null !== finishedWork.stateNode && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
				break;
			case 27:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				null !== current && flags & 4 && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
				break;
			case 5:
				ii = offscreenDirectParentIsHidden;
				offscreenDirectParentIsHidden = !1;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				offscreenDirectParentIsHidden = ii;
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				if (finishedWork.flags & 32) {
					root = finishedWork.stateNode;
					try {
						setTextContent(root, ""), viewTransitionMutationContext = !0;
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				flags & 4 && null != finishedWork.stateNode && (root = finishedWork.memoizedProps, commitHostUpdate(finishedWork, root, null !== current ? current.memoizedProps : root));
				flags & 1024 && (needsFormReset = !0);
				break;
			case 6:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				if (flags & 4) {
					if (null === finishedWork.stateNode) throw Error(formatProdErrorMessage(162));
					root = finishedWork.memoizedProps;
					lanes = finishedWork.stateNode;
					try {
						lanes.nodeValue = root, viewTransitionMutationContext = !0;
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				break;
			case 3:
				viewTransitionMutationContext = !1;
				tagCaches = null;
				ii = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(root.containerInfo);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				currentHoistableRoot = ii;
				commitReconciliationEffects(finishedWork);
				if (flags & 4 && null !== current && current.memoizedState.isDehydrated) try {
					retryIfBlockedOn(root.containerInfo);
				} catch (error) {
					captureCommitPhaseError(finishedWork, finishedWork.return, error);
				}
				needsFormReset && (needsFormReset = !1, recursivelyResetForms(finishedWork));
				viewTransitionMutationContext = !1;
				break;
			case 4:
				flags = offscreenDirectParentIsHidden;
				offscreenDirectParentIsHidden = offscreenSubtreeIsHidden;
				current = pushMutationContext();
				ii = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(finishedWork.stateNode.containerInfo);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				currentHoistableRoot = ii;
				viewTransitionMutationContext && inUpdateViewTransition && (rootViewTransitionAffected = !0);
				viewTransitionMutationContext = current;
				offscreenDirectParentIsHidden = flags;
				break;
			case 12:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				break;
			case 31:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 13:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				finishedWork.child.flags & 8192 && null !== finishedWork.memoizedState !== (null !== current && null !== current.memoizedState) && (globalMostRecentFallbackTime = now());
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 22:
				ii = null !== finishedWork.memoizedState;
				_eventPayloads$ii2 = null !== current && null !== current.memoizedState;
				var prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden, prevOffscreenDirectParentIsHidden$166 = offscreenDirectParentIsHidden;
				offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || ii;
				offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166 || ii;
				offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || _eventPayloads$ii2;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
				offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166;
				offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden;
				commitReconciliationEffects(finishedWork);
				flags & 8192 && (root = finishedWork.stateNode, root._visibility = ii ? root._visibility & -2 : root._visibility | 1, !ii || null === current || _eventPayloads$ii2 || offscreenSubtreeIsHidden || offscreenSubtreeWasHidden || (root = _eventPayloads$ii2 || offscreenSubtreeWasHidden, lanes = offscreenSubtreeIsHidden, current = offscreenSubtreeWasHidden, offscreenSubtreeIsHidden = ii || offscreenSubtreeIsHidden, offscreenSubtreeWasHidden = root, recursivelyTraverseDisappearLayoutEffects(finishedWork, 2), offscreenSubtreeIsHidden = lanes, offscreenSubtreeWasHidden = current), !ii && offscreenDirectParentIsHidden || hideOrUnhideAllChildren(finishedWork, ii));
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (lanes = root.retryQueue, null !== lanes && (root.retryQueue = null, attachSuspenseRetryListeners(finishedWork, lanes))));
				break;
			case 19:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 30:
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				flags = pushMutationContext();
				ii = inUpdateViewTransition;
				_eventPayloads$ii2 = (lanes & 335544064) === lanes;
				prevOffscreenSubtreeIsHidden = finishedWork.memoizedProps;
				inUpdateViewTransition = _eventPayloads$ii2 && "none" !== getViewTransitionClassName(prevOffscreenSubtreeIsHidden.default, prevOffscreenSubtreeIsHidden.update);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				_eventPayloads$ii2 && null !== current && viewTransitionMutationContext && (finishedWork.flags |= 4);
				inUpdateViewTransition = ii;
				viewTransitionMutationContext = flags;
				break;
			case 21: break;
			case 7: flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return)), current && null !== current.stateNode && (current.stateNode._fragmentFiber = finishedWork);
			default: recursivelyTraverseMutationEffects(root, finishedWork, lanes), commitReconciliationEffects(finishedWork);
		}
	}
	function commitReconciliationEffects(finishedWork) {
		var flags = finishedWork.flags;
		if (flags & 2) {
			try {
				for (var hostParentFiber, parentFiber = finishedWork.return; null !== parentFiber;) {
					if (isHostParent(parentFiber)) {
						hostParentFiber = parentFiber;
						break;
					}
					parentFiber = parentFiber.return;
				}
				parentFiber = null;
				for (var parent = finishedWork.return; null !== parent;) {
					if (isFragmentInstanceParent(parent)) {
						var fragmentInstance = parent.stateNode;
						null === parentFiber ? parentFiber = [fragmentInstance] : parentFiber.push(fragmentInstance);
					}
					if (isFragmentInstanceHostBoundary(parent)) break;
					parent = parent.return;
				}
				var JSCompiler_inline_result = parentFiber;
				if (null == hostParentFiber) throw Error(formatProdErrorMessage(160));
				switch (hostParentFiber.tag) {
					case 27:
						var parent$jscomp$0 = hostParentFiber.stateNode;
						insertOrAppendPlacementNode(finishedWork, getHostSibling(finishedWork), parent$jscomp$0, JSCompiler_inline_result);
						break;
					case 5:
						var parent$149 = hostParentFiber.stateNode;
						hostParentFiber.flags & 32 && (setTextContent(parent$149, ""), hostParentFiber.flags &= -33);
						insertOrAppendPlacementNode(finishedWork, getHostSibling(finishedWork), parent$149, JSCompiler_inline_result);
						break;
					case 3:
					case 4:
						var parent$151 = hostParentFiber.stateNode.containerInfo;
						insertOrAppendPlacementNodeIntoContainer(finishedWork, getHostSibling(finishedWork), parent$151, JSCompiler_inline_result);
						break;
					default: throw Error(formatProdErrorMessage(161));
				}
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
			finishedWork.flags &= -3;
		}
		flags & 4096 && (finishedWork.flags &= -4097);
	}
	function recursivelyResetForms(parentFiber) {
		if (parentFiber.subtreeFlags & 1024) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var fiber = parentFiber;
			recursivelyResetForms(fiber);
			5 === fiber.tag && fiber.flags & 1024 && (fiber = fiber.stateNode, _enabled = !0, fiber.reset(), _enabled = !1);
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseAfterMutationEffects(root, parentFiber) {
		if (parentFiber.subtreeFlags & 9270) for (parentFiber = parentFiber.child; null !== parentFiber;) commitAfterMutationEffectsOnFiber(parentFiber, root), parentFiber = parentFiber.sibling;
		else measureNestedViewTransitions(parentFiber, !1);
	}
	function commitAfterMutationEffectsOnFiber(finishedWork, root) {
		var current = finishedWork.alternate;
		if (null === current) commitEnterViewTransitions(finishedWork, !1);
		else switch (finishedWork.tag) {
			case 3:
				rootViewTransitionNameCanceled = viewTransitionContextChanged = !1;
				pushViewTransitionCancelableScope();
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				if (!viewTransitionContextChanged && !rootViewTransitionAffected) {
					finishedWork = viewTransitionCancelableChildren;
					if (null !== finishedWork) for (var i = 0; i < finishedWork.length; i += 3) {
						current = finishedWork[i];
						var oldName = finishedWork[i + 1];
						restoreViewTransitionName(current, finishedWork[i + 2]);
						current = current.ownerDocument.documentElement;
						null !== current && current.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + oldName + ")"
						});
					}
					finishedWork = root.containerInfo;
					finishedWork = 9 === finishedWork.nodeType ? finishedWork.documentElement : finishedWork.ownerDocument.documentElement;
					null !== finishedWork && "" === finishedWork.style.viewTransitionName && (finishedWork.style.viewTransitionName = "none", finishedWork.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), finishedWork.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					}));
					rootViewTransitionNameCanceled = !0;
				}
				viewTransitionCancelableChildren = null;
				break;
			case 5:
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				break;
			case 4:
				i = viewTransitionContextChanged;
				viewTransitionContextChanged = !1;
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				viewTransitionContextChanged && (rootViewTransitionAffected = !0);
				viewTransitionContextChanged = i;
				break;
			case 22:
				null === finishedWork.memoizedState && (null !== current.memoizedState ? commitEnterViewTransitions(finishedWork, !1) : recursivelyTraverseAfterMutationEffects(root, finishedWork));
				break;
			case 30:
				i = viewTransitionContextChanged;
				oldName = pushViewTransitionCancelableScope();
				viewTransitionContextChanged = !1;
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				viewTransitionContextChanged && (finishedWork.flags |= 4);
				var props = finishedWork.memoizedProps, state = finishedWork.stateNode;
				root = getViewTransitionName(props, state);
				state = getViewTransitionName(current.memoizedProps, state);
				var className = getViewTransitionClassName(props.default, props.update);
				"none" === className ? root = !1 : (props = current.memoizedState, current.memoizedState = null, current = finishedWork.child, viewTransitionHostInstanceIdx = 0, root = measureViewTransitionHostInstancesRecursive(finishedWork, current, root, state, className, props, !0), viewTransitionHostInstanceIdx !== (null === props ? 0 : props.length) && (finishedWork.flags |= 32));
				0 !== (finishedWork.flags & 4) && root ? (scheduleViewTransitionEvent(finishedWork, finishedWork.memoizedProps.onUpdate), viewTransitionCancelableChildren = oldName) : null !== oldName && (oldName.push.apply(oldName, viewTransitionCancelableChildren), viewTransitionCancelableChildren = oldName);
				viewTransitionContextChanged = 0 !== (finishedWork.flags & 32) ? !0 : i;
				break;
			default: recursivelyTraverseAfterMutationEffects(root, finishedWork);
		}
	}
	function recursivelyTraverseLayoutEffects(root, parentFiber) {
		if (parentFiber.subtreeFlags & 8772) for (parentFiber = parentFiber.child; null !== parentFiber;) commitLayoutEffectOnFiber(root, parentFiber.alternate, parentFiber), parentFiber = parentFiber.sibling;
	}
	function recursivelyTraverseDisappearLayoutEffects(parentFiber, layoutEffectTraversalFlags$jscomp$0) {
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedWork = parentFiber, layoutEffectTraversalFlags = layoutEffectTraversalFlags$jscomp$0;
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					commitHookEffectListUnmount(4, finishedWork, finishedWork.return);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 1:
					safelyDetachRef(finishedWork, finishedWork.return);
					var instance = finishedWork.stateNode;
					"function" === typeof instance.componentWillUnmount && safelyCallComponentWillUnmount(finishedWork, finishedWork.return, instance);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 27: 0 !== (layoutEffectTraversalFlags & 2) && releaseSingletonInstance(finishedWork.stateNode, finishedWork.type, finishedWork.memoizedProps);
				case 5:
					safelyDetachRef(finishedWork, finishedWork.return);
					5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceDeletionEffects(finishedWork);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 6:
					commitFragmentInstanceDeletionEffects(finishedWork);
					break;
				case 26:
					safelyDetachRef(finishedWork, finishedWork.return);
					instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState || null === instance || offscreenSubtreeWasHidden || instance.parentNode.removeChild(instance);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 22:
					null === finishedWork.memoizedState && recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 30:
					safelyDetachRef(finishedWork, finishedWork.return);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 7: safelyDetachRef(finishedWork, finishedWork.return);
				default: recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseReappearLayoutEffects(finishedRoot$jscomp$0, parentFiber, layoutEffectTraversalFlags) {
		layoutEffectTraversalFlags = 0 !== (parentFiber.subtreeFlags & 8772) ? layoutEffectTraversalFlags : layoutEffectTraversalFlags & -2;
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var current = parentFiber.alternate, finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags, includeWorkInProgressEffects = 0 !== (layoutEffectTraversalFlags & 1);
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 15:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					commitHookEffectListMount(4, finishedWork);
					break;
				case 1:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					current = finishedWork;
					finishedRoot = current.stateNode;
					if ("function" === typeof finishedRoot.componentDidMount) try {
						finishedRoot.componentDidMount();
					} catch (error) {
						captureCommitPhaseError(current, current.return, error);
					}
					current = finishedWork;
					finishedRoot = current.updateQueue;
					if (null !== finishedRoot) {
						var instance = current.stateNode;
						try {
							var hiddenCallbacks = finishedRoot.shared.hiddenCallbacks;
							if (null !== hiddenCallbacks) for (finishedRoot.shared.hiddenCallbacks = null, finishedRoot = 0; finishedRoot < hiddenCallbacks.length; finishedRoot++) callCallback(hiddenCallbacks[finishedRoot], instance);
						} catch (error) {
							captureCommitPhaseError(current, current.return, error);
						}
					}
					includeWorkInProgressEffects && flags & 64 && commitClassCallbacks(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 27: 0 !== (layoutEffectTraversalFlags & 2) && commitHostSingletonAcquisition(finishedWork);
				case 5:
					5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceInsertionEffects(finishedWork);
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 6:
					commitFragmentInstanceInsertionEffects(finishedWork);
					break;
				case 26:
					instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState || null === instance || offscreenSubtreeIsHidden || mountHoistable(getHoistableRoot(instance.ownerDocument), finishedWork.type, instance);
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 12:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					break;
				case 31:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
					break;
				case 13:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
					break;
				case 22:
					null === finishedWork.memoizedState && recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 30:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 7: safelyAttachRef(finishedWork, finishedWork.return);
				default: recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function commitOffscreenPassiveMountEffects(current, finishedWork) {
		var previousCache = null;
		null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (previousCache = current.memoizedState.cachePool.pool);
		current = null;
		null !== finishedWork.memoizedState && null !== finishedWork.memoizedState.cachePool && (current = finishedWork.memoizedState.cachePool.pool);
		current !== previousCache && (null != current && current.refCount++, null != previousCache && releaseCache(previousCache));
	}
	function commitCachePassiveMountEffect(current, finishedWork) {
		current = null;
		null !== finishedWork.alternate && (current = finishedWork.alternate.memoizedState.cache);
		finishedWork = finishedWork.memoizedState.cache;
		finishedWork !== current && (finishedWork.refCount++, null != current && releaseCache(current));
	}
	function recursivelyTraversePassiveMountEffects(root, parentFiber, committedLanes, committedTransitions) {
		var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
		if (parentFiber.subtreeFlags & (isViewTransitionEligible ? 10262 : 10256)) for (parentFiber = parentFiber.child; null !== parentFiber;) commitPassiveMountOnFiber(root, parentFiber, committedLanes, committedTransitions), parentFiber = parentFiber.sibling;
		else isViewTransitionEligible && restoreNestedViewTransitions(parentFiber);
	}
	function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions) {
		var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
		isViewTransitionEligible && null === finishedWork.alternate && null !== finishedWork.return && null !== finishedWork.return.alternate && restoreEnterOrExitViewTransitions(finishedWork);
		var flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				flags & 2048 && commitHookEffectListMount(9, finishedWork);
				break;
			case 1:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 3:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				isViewTransitionEligible && rootViewTransitionNameCanceled && (finishedRoot = finishedRoot.containerInfo, finishedRoot = 9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, "root" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""), finishedRoot = finishedRoot.ownerDocument.documentElement, null !== finishedRoot && "none" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""));
				flags & 2048 && (flags = null, null !== finishedWork.alternate && (flags = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== flags && (finishedWork.refCount++, null != flags && releaseCache(flags)));
				break;
			case 12:
				if (flags & 2048) {
					recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
					flags = finishedWork.stateNode;
					try {
						var _finishedWork$memoize2 = finishedWork.memoizedProps, id = _finishedWork$memoize2.id, onPostCommit = _finishedWork$memoize2.onPostCommit;
						"function" === typeof onPostCommit && onPostCommit(id, null === finishedWork.alternate ? "mount" : "update", flags.passiveEffectDuration, -0);
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				} else recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 31:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 13:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 23: break;
			case 22:
				_finishedWork$memoize2 = finishedWork.stateNode;
				id = finishedWork.alternate;
				null !== finishedWork.memoizedState ? (isViewTransitionEligible && null !== id && null === id.memoizedState && restoreEnterOrExitViewTransitions(id), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork)) : (isViewTransitionEligible && null !== id && null !== id.memoizedState && restoreEnterOrExitViewTransitions(finishedWork), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : (_finishedWork$memoize2._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, 0 !== (finishedWork.subtreeFlags & 10256))));
				flags & 2048 && commitOffscreenPassiveMountEffects(id, finishedWork);
				break;
			case 24:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
				break;
			case 30:
				isViewTransitionEligible && (flags = finishedWork.alternate, null !== flags && (restoreViewTransitionOnHostInstances(flags.child, !0), restoreViewTransitionOnHostInstances(finishedWork.child, !0)));
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			default: recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
		}
	}
	function recursivelyTraverseReconnectPassiveEffects(finishedRoot$jscomp$0, parentFiber, committedLanes$jscomp$0, committedTransitions$jscomp$0, includeWorkInProgressEffects) {
		includeWorkInProgressEffects = includeWorkInProgressEffects && 0 !== (parentFiber.subtreeFlags & 10256);
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, committedLanes = committedLanes$jscomp$0, committedTransitions = committedTransitions$jscomp$0, flags = finishedWork.flags;
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 15:
					recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
					commitHookEffectListMount(8, finishedWork);
					break;
				case 23: break;
				case 22:
					var instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects));
					includeWorkInProgressEffects && flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
					break;
				case 24:
					recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
					includeWorkInProgressEffects && flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
					break;
				default: recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseAtomicPassiveEffects(finishedRoot$jscomp$0, parentFiber) {
		if (parentFiber.subtreeFlags & 10256) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
			switch (finishedWork.tag) {
				case 22:
					recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
					flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
					break;
				case 24:
					recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
					flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
					break;
				default: recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	var suspenseyCommitFlag = 8192;
	function recursivelyAccumulateSuspenseyCommit(parentFiber, committedLanes, suspendedState) {
		if (parentFiber.subtreeFlags & suspenseyCommitFlag) for (parentFiber = parentFiber.child; null !== parentFiber;) accumulateSuspenseyCommitOnFiber(parentFiber, committedLanes, suspendedState), parentFiber = parentFiber.sibling;
	}
	function accumulateSuspenseyCommitOnFiber(fiber, committedLanes, suspendedState) {
		switch (fiber.tag) {
			case 26:
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				fiber.flags & suspenseyCommitFlag && (null !== fiber.memoizedState ? suspendResource(suspendedState, currentHoistableRoot, fiber.memoizedState, fiber.memoizedProps) : (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber)));
				break;
			case 5:
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				fiber.flags & suspenseyCommitFlag && (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber));
				break;
			case 3:
			case 4:
				var previousHoistableRoot = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(fiber.stateNode.containerInfo);
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				currentHoistableRoot = previousHoistableRoot;
				break;
			case 22:
				null === fiber.memoizedState && (previousHoistableRoot = fiber.alternate, null !== previousHoistableRoot && null !== previousHoistableRoot.memoizedState ? (previousHoistableRoot = suspenseyCommitFlag, suspenseyCommitFlag = 16777216, recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState), suspenseyCommitFlag = previousHoistableRoot) : recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState));
				break;
			case 30:
				if (0 !== (fiber.flags & suspenseyCommitFlag) && (previousHoistableRoot = fiber.memoizedProps.name, null != previousHoistableRoot && "auto" !== previousHoistableRoot)) {
					var state = fiber.stateNode;
					state.paired = null;
					null === appearingViewTransitions && (appearingViewTransitions = /* @__PURE__ */ new Map());
					appearingViewTransitions.set(previousHoistableRoot, state);
				}
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				break;
			default: recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
		}
	}
	function detachAlternateSiblings(parentFiber) {
		var previousFiber = parentFiber.alternate;
		if (null !== previousFiber && (parentFiber = previousFiber.child, null !== parentFiber)) {
			previousFiber.child = null;
			do
				previousFiber = parentFiber.sibling, parentFiber.sibling = null, parentFiber = previousFiber;
			while (null !== parentFiber);
		}
	}
	function recursivelyTraversePassiveUnmountEffects(parentFiber) {
		var deletions = parentFiber.deletions;
		if (0 !== (parentFiber.flags & 16)) {
			if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
				var childToDelete = deletions[i];
				nextEffect = childToDelete;
				commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
			}
			detachAlternateSiblings(parentFiber);
		}
		if (parentFiber.subtreeFlags & 10256) for (parentFiber = parentFiber.child; null !== parentFiber;) commitPassiveUnmountOnFiber(parentFiber), parentFiber = parentFiber.sibling;
	}
	function commitPassiveUnmountOnFiber(finishedWork) {
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				finishedWork.flags & 2048 && commitHookEffectListUnmount(9, finishedWork, finishedWork.return);
				break;
			case 3:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			case 12:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			case 22:
				var instance = finishedWork.stateNode;
				null !== finishedWork.memoizedState && instance._visibility & 2 && (null === finishedWork.return || 13 !== finishedWork.return.tag) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork)) : recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			default: recursivelyTraversePassiveUnmountEffects(finishedWork);
		}
	}
	function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
		var deletions = parentFiber.deletions;
		if (0 !== (parentFiber.flags & 16)) {
			if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
				var childToDelete = deletions[i];
				nextEffect = childToDelete;
				commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
			}
			detachAlternateSiblings(parentFiber);
		}
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			deletions = parentFiber;
			switch (deletions.tag) {
				case 0:
				case 11:
				case 15:
					commitHookEffectListUnmount(8, deletions, deletions.return);
					recursivelyTraverseDisconnectPassiveEffects(deletions);
					break;
				case 22:
					i = deletions.stateNode;
					i._visibility & 2 && (i._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(deletions));
					break;
				default: recursivelyTraverseDisconnectPassiveEffects(deletions);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
		for (; null !== nextEffect;) {
			var fiber = nextEffect;
			switch (fiber.tag) {
				case 0:
				case 11:
				case 15:
					commitHookEffectListUnmount(8, fiber, nearestMountedAncestor);
					break;
				case 23:
				case 22:
					if (null !== fiber.memoizedState && null !== fiber.memoizedState.cachePool) {
						var cache = fiber.memoizedState.cachePool.pool;
						null != cache && cache.refCount++;
					}
					break;
				case 24: releaseCache(fiber.memoizedState.cache);
			}
			cache = fiber.child;
			if (null !== cache) cache.return = fiber, nextEffect = cache;
			else a: for (fiber = deletedSubtreeRoot; null !== nextEffect;) {
				cache = nextEffect;
				var sibling = cache.sibling, returnFiber = cache.return;
				detachFiberAfterEffects(cache);
				if (cache === fiber) {
					nextEffect = null;
					break a;
				}
				if (null !== sibling) {
					sibling.return = returnFiber;
					nextEffect = sibling;
					break a;
				}
				nextEffect = returnFiber;
			}
		}
	}
	var DefaultAsyncDispatcher = {
		getCacheForType: function(resourceType) {
			var cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
			void 0 === cacheForType && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType));
			return cacheForType;
		},
		cacheSignal: function() {
			return readContext(CacheContext).controller.signal;
		}
	}, PossiblyWeakMap = "function" === typeof WeakMap ? WeakMap : Map, executionContext = 0, workInProgressRoot = null, workInProgress = null, workInProgressRootRenderLanes = 0, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = !1, workInProgressRootIsPrerendering = !1, workInProgressRootDidAttachPingListener = !1, entangledRenderLanes = 0, workInProgressRootExitStatus = 0, workInProgressRootSkippedLanes = 0, workInProgressRootInterleavedUpdatedLanes = 0, workInProgressRootPingedLanes = 0, workInProgressDeferredLane = 0, workInProgressSuspendedRetryLanes = 0, workInProgressRootConcurrentErrors = null, workInProgressRootRecoverableErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = !1, globalMostRecentFallbackTime = 0, globalMostRecentTransitionTime = 0, workInProgressRootRenderTargetTime = 1e400, workInProgressTransitions = null, legacyErrorBoundariesThatAlreadyFailed = null, pendingEffectsStatus = 0, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = 0, pendingEffectsRemainingLanes = 0, pendingPassiveTransitions = null, pendingRecoverableErrors = null, pendingViewTransition = null, pendingViewTransitionEvents = null, pendingTransitionTypes = null, nestedUpdateCount = 0, rootWithNestedUpdates = null;
	function requestUpdateLane() {
		return 0 !== (executionContext & 2) && 0 !== workInProgressRootRenderLanes ? workInProgressRootRenderLanes & -workInProgressRootRenderLanes : null !== ReactSharedInternals.T ? requestTransitionLane() : resolveUpdatePriority();
	}
	function requestDeferredLane() {
		if (0 === workInProgressDeferredLane) if (0 === (workInProgressRootRenderLanes & 536870912) || isHydrating) {
			var lane = nextTransitionDeferredLane;
			nextTransitionDeferredLane <<= 1;
			0 === (nextTransitionDeferredLane & 3932160) && (nextTransitionDeferredLane = 262144);
			workInProgressDeferredLane = lane;
		} else workInProgressDeferredLane = 536870912;
		lane = suspenseHandlerStackCursor.current;
		null !== lane && (lane.flags |= 32);
		return workInProgressDeferredLane;
	}
	function scheduleViewTransitionEvent(fiber, callback) {
		if (null != callback) {
			var state = fiber.stateNode, instance = state.ref;
			null === instance && (instance = state.ref = createViewTransitionInstance(getViewTransitionName(fiber.memoizedProps, state)));
			null === pendingViewTransitionEvents && (pendingViewTransitionEvents = []);
			pendingViewTransitionEvents.push(callback.bind(null, instance));
		}
	}
	function scheduleUpdateOnFiber(root, fiber, lane) {
		if (root === workInProgressRoot && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root.cancelPendingCommit) prepareFreshStack(root, 0), markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, !1);
		markRootUpdated$1(root, lane);
		if (0 === (executionContext & 2) || root !== workInProgressRoot) root === workInProgressRoot && (0 === (executionContext & 2) && (workInProgressRootInterleavedUpdatedLanes |= lane), 4 === workInProgressRootExitStatus && markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, !1)), ensureRootIsScheduled(root);
	}
	function performWorkOnRoot(root$jscomp$0, lanes, forceSync) {
		if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
		var shouldTimeSlice = !forceSync && 0 === (lanes & 127) && 0 === (lanes & root$jscomp$0.expiredLanes) || checkIfRootIsPrerendering(root$jscomp$0, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root$jscomp$0, lanes) : renderRootSync(root$jscomp$0, lanes, !0), renderWasConcurrent = shouldTimeSlice;
		do {
			if (0 === exitStatus) {
				workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended(root$jscomp$0, lanes, 0, !1);
				break;
			} else {
				forceSync = root$jscomp$0.current.alternate;
				if (renderWasConcurrent && !isRenderConsistentWithExternalStores(forceSync)) {
					exitStatus = renderRootSync(root$jscomp$0, lanes, !1);
					renderWasConcurrent = !1;
					continue;
				}
				if (2 === exitStatus) {
					renderWasConcurrent = lanes;
					if (root$jscomp$0.errorRecoveryDisabledLanes & renderWasConcurrent) var JSCompiler_inline_result = 0;
					else JSCompiler_inline_result = root$jscomp$0.pendingLanes & -536870913, JSCompiler_inline_result = 0 !== JSCompiler_inline_result ? JSCompiler_inline_result : JSCompiler_inline_result & 536870912 ? 536870912 : 0;
					if (0 !== JSCompiler_inline_result) {
						lanes = JSCompiler_inline_result;
						a: {
							var root = root$jscomp$0;
							exitStatus = workInProgressRootConcurrentErrors;
							var wasRootDehydrated = root.current.memoizedState.isDehydrated;
							wasRootDehydrated && (prepareFreshStack(root, JSCompiler_inline_result).flags |= 256);
							JSCompiler_inline_result = renderRootSync(root, JSCompiler_inline_result, !1);
							if (2 !== JSCompiler_inline_result && 6 !== JSCompiler_inline_result) {
								if (workInProgressRootDidAttachPingListener && !wasRootDehydrated) {
									root.errorRecoveryDisabledLanes |= renderWasConcurrent;
									workInProgressRootInterleavedUpdatedLanes |= renderWasConcurrent;
									exitStatus = 4;
									break a;
								}
								renderWasConcurrent = workInProgressRootRecoverableErrors;
								workInProgressRootRecoverableErrors = exitStatus;
								null !== renderWasConcurrent && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = renderWasConcurrent : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, renderWasConcurrent));
							}
							exitStatus = JSCompiler_inline_result;
						}
						renderWasConcurrent = !1;
						if (2 !== exitStatus) continue;
					}
				}
				if (1 === exitStatus) {
					prepareFreshStack(root$jscomp$0, 0);
					markRootSuspended(root$jscomp$0, lanes, 0, !0);
					break;
				}
				a: {
					shouldTimeSlice = root$jscomp$0;
					renderWasConcurrent = exitStatus;
					switch (renderWasConcurrent) {
						case 0:
						case 1: throw Error(formatProdErrorMessage(345));
						case 4: if ((lanes & 4194048) !== lanes && (lanes & 62914560) !== lanes) break;
						case 6:
							markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
							break a;
						case 2:
							workInProgressRootRecoverableErrors = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(formatProdErrorMessage(329));
					}
					if ((lanes & 62914560) === lanes && (exitStatus = globalMostRecentFallbackTime + 300 - now(), 10 < exitStatus)) {
						markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
						if (0 !== getNextLanes(shouldTimeSlice, 0, !0)) break a;
						pendingEffectsLanes = lanes;
						shouldTimeSlice.timeoutHandle = scheduleTimeout(completeRootWhenReady.bind(null, shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, "Throttled", -0, 0), exitStatus);
						break a;
					}
					completeRootWhenReady(shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, null, -0, 0);
				}
			}
			break;
		} while (1);
		ensureRootIsScheduled(root$jscomp$0);
	}
	function completeRootWhenReady(root, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
		root.timeoutHandle = -1;
		var subtreeFlags = finishedWork.subtreeFlags, isViewTransitionEligible = (lanes & 335544064) === lanes;
		suspendedCommitReason = null;
		if (isViewTransitionEligible || subtreeFlags & 8192 || 16785408 === (subtreeFlags & 16785408)) {
			if (suspendedCommitReason = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: noop$1
			}, appearingViewTransitions = null, accumulateSuspenseyCommitOnFiber(finishedWork, lanes, suspendedCommitReason), isViewTransitionEligible && (subtreeFlags = suspendedCommitReason, isViewTransitionEligible = root.containerInfo, isViewTransitionEligible = (9 === isViewTransitionEligible.nodeType ? isViewTransitionEligible : isViewTransitionEligible.ownerDocument).__reactViewTransition, null != isViewTransitionEligible && (subtreeFlags.count++, subtreeFlags.waitingForViewTransition = !0, subtreeFlags = onUnsuspend.bind(subtreeFlags), isViewTransitionEligible.finished.then(subtreeFlags, subtreeFlags))), subtreeFlags = (lanes & 62914560) === lanes ? globalMostRecentFallbackTime - now() : (lanes & 4194048) === lanes ? globalMostRecentTransitionTime - now() : 0, subtreeFlags = waitForCommitToBeReady(suspendedCommitReason, subtreeFlags), null !== subtreeFlags) {
				pendingEffectsLanes = lanes;
				root.cancelPendingCommit = subtreeFlags(completeRoot.bind(null, root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, null, completedRenderStartTime, completedRenderEndTime));
				markRootSuspended(root, lanes, spawnedLane, !didSkipSuspendedSiblings);
				return;
			}
		}
		completeRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason);
	}
	function isRenderConsistentWithExternalStores(finishedWork) {
		for (var node = finishedWork;;) {
			var tag = node.tag;
			if ((0 === tag || 11 === tag || 15 === tag) && node.flags & 16384 && (tag = node.updateQueue, null !== tag && (tag = tag.stores, null !== tag))) for (var i = 0; i < tag.length; i++) {
				var check = tag[i], getSnapshot = check.getSnapshot;
				check = check.value;
				try {
					if (!objectIs(getSnapshot(), check)) return !1;
				} catch (error) {
					return !1;
				}
			}
			tag = node.child;
			if (node.subtreeFlags & 16384 && null !== tag) tag.return = node, node = tag;
			else {
				if (node === finishedWork) break;
				for (; null === node.sibling;) {
					if (null === node.return || node.return === finishedWork) return !0;
					node = node.return;
				}
				node.sibling.return = node.return;
				node = node.sibling;
			}
		}
		return !0;
	}
	function markRootSuspended(root, suspendedLanes, spawnedLane, didAttemptEntireTree) {
		suspendedLanes = getEntangledLanes(root, suspendedLanes);
		suspendedLanes &= ~workInProgressRootPingedLanes;
		suspendedLanes &= ~workInProgressRootInterleavedUpdatedLanes;
		root.suspendedLanes |= suspendedLanes;
		root.pingedLanes &= ~suspendedLanes;
		didAttemptEntireTree && (root.warmLanes |= suspendedLanes);
		didAttemptEntireTree = root.expirationTimes;
		for (var lanes = suspendedLanes; 0 < lanes;) {
			var index$6 = 31 - clz32(lanes), lane = 1 << index$6;
			didAttemptEntireTree[index$6] = -1;
			lanes &= ~lane;
		}
		0 !== spawnedLane && markSpawnedDeferredLane(root, spawnedLane, suspendedLanes);
	}
	function flushSyncWork$1() {
		return 0 === (executionContext & 6) ? (flushSyncWorkAcrossRoots_impl(0, !1), !1) : !0;
	}
	function resetWorkInProgressStack() {
		if (null !== workInProgress) {
			if (0 === workInProgressSuspendedReason) var interruptedWork = workInProgress.return;
			else interruptedWork = workInProgress, lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(interruptedWork), thenableState$1 = null, thenableIndexCounter$1 = 0, interruptedWork = workInProgress;
			for (; null !== interruptedWork;) unwindInterruptedWork(interruptedWork.alternate, interruptedWork), interruptedWork = interruptedWork.return;
			workInProgress = null;
		}
	}
	function prepareFreshStack(root, lanes) {
		var timeoutHandle = root.timeoutHandle;
		-1 !== timeoutHandle && (root.timeoutHandle = -1, cancelTimeout(timeoutHandle));
		timeoutHandle = root.cancelPendingCommit;
		null !== timeoutHandle && (root.cancelPendingCommit = null, timeoutHandle());
		pendingEffectsLanes = 0;
		resetWorkInProgressStack();
		workInProgressRoot = root;
		workInProgress = timeoutHandle = createWorkInProgress(root.current, null);
		workInProgressRootRenderLanes = lanes;
		workInProgressSuspendedReason = 0;
		workInProgressThrownValue = null;
		workInProgressRootDidSkipSuspendedSiblings = !1;
		workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
		workInProgressRootDidAttachPingListener = !1;
		workInProgressSuspendedRetryLanes = workInProgressDeferredLane = workInProgressRootPingedLanes = workInProgressRootInterleavedUpdatedLanes = workInProgressRootSkippedLanes = workInProgressRootExitStatus = 0;
		workInProgressRootRecoverableErrors = workInProgressRootConcurrentErrors = null;
		workInProgressRootDidIncludeRecursiveRenderUpdate = !1;
		entangledRenderLanes = getEntangledLanes(root, lanes);
		finishQueueingConcurrentUpdates();
		return timeoutHandle;
	}
	function handleThrow(root, thrownValue) {
		currentlyRenderingFiber = null;
		ReactSharedInternals.H = ContextOnlyDispatcher;
		thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 3) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 4) : workInProgressSuspendedReason = thrownValue === SelectiveHydrationException ? 8 : null !== thrownValue && "object" === typeof thrownValue && "function" === typeof thrownValue.then ? 6 : 1;
		workInProgressThrownValue = thrownValue;
		null === workInProgress && (workInProgressRootExitStatus = 1, logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current)));
	}
	function shouldRemainOnPreviousScreen() {
		var handler = suspenseHandlerStackCursor.current;
		return null === handler ? !0 : (workInProgressRootRenderLanes & 4194048) === workInProgressRootRenderLanes ? null === shellBoundary ? !0 : !1 : (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes || 0 !== (workInProgressRootRenderLanes & 536870912) ? handler === shellBoundary : !1;
	}
	function pushDispatcher() {
		var prevDispatcher = ReactSharedInternals.H;
		ReactSharedInternals.H = ContextOnlyDispatcher;
		return null === prevDispatcher ? ContextOnlyDispatcher : prevDispatcher;
	}
	function pushAsyncDispatcher() {
		var prevAsyncDispatcher = ReactSharedInternals.A;
		ReactSharedInternals.A = DefaultAsyncDispatcher;
		return prevAsyncDispatcher;
	}
	function renderDidSuspendDelayIfPossible() {
		workInProgressRootExitStatus = 4;
		workInProgressRootDidSkipSuspendedSiblings || (workInProgressRootRenderLanes & 4194048) !== workInProgressRootRenderLanes && null !== suspenseHandlerStackCursor.current || (workInProgressRootIsPrerendering = !0);
		0 === (workInProgressRootSkippedLanes & 0x7ffffff) && 0 === (workInProgressRootInterleavedUpdatedLanes & 0x7ffffff) || null === workInProgressRoot || markRootSuspended(workInProgressRoot, workInProgressRootRenderLanes, workInProgressDeferredLane, !1);
	}
	function renderRootSync(root, lanes, shouldYieldForPrerendering) {
		var prevExecutionContext = executionContext;
		executionContext |= 2;
		var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
		if (workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes) workInProgressTransitions = null, prepareFreshStack(root, lanes);
		lanes = !1;
		var exitStatus = workInProgressRootExitStatus;
		a: do
			try {
				if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
					var unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
					switch (workInProgressSuspendedReason) {
						case 8:
							resetWorkInProgressStack();
							exitStatus = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							null === suspenseHandlerStackCursor.current && (lanes = !0);
							var reason = workInProgressSuspendedReason;
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
							if (shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
								exitStatus = 0;
								break a;
							}
							break;
						default: reason = workInProgressSuspendedReason, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
					}
				}
				workLoopSync();
				exitStatus = workInProgressRootExitStatus;
				break;
			} catch (thrownValue$184) {
				handleThrow(root, thrownValue$184);
			}
		while (1);
		lanes && root.shellSuspendCounter++;
		lastContextDependency = currentlyRenderingFiber$1 = null;
		executionContext = prevExecutionContext;
		ReactSharedInternals.H = prevDispatcher;
		ReactSharedInternals.A = prevAsyncDispatcher;
		null === workInProgress && (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates());
		return exitStatus;
	}
	function workLoopSync() {
		for (; null !== workInProgress;) performUnitOfWork(workInProgress);
	}
	function renderRootConcurrent(root, lanes) {
		var prevExecutionContext = executionContext;
		executionContext |= 2;
		var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
		workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes ? (workInProgressTransitions = null, workInProgressRootRenderTargetTime = now() + 500, prepareFreshStack(root, lanes)) : workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
		a: do
			try {
				if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
					lanes = workInProgress;
					var thrownValue = workInProgressThrownValue;
					b: switch (workInProgressSuspendedReason) {
						case 1:
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 1);
							break;
						case 2:
						case 9:
							if (isThenableResolved(thrownValue)) {
								workInProgressSuspendedReason = 0;
								workInProgressThrownValue = null;
								replaySuspendedUnitOfWork(lanes);
								break;
							}
							lanes = function() {
								2 !== workInProgressSuspendedReason && 9 !== workInProgressSuspendedReason || workInProgressRoot !== root || (workInProgressSuspendedReason = 7);
								ensureRootIsScheduled(root);
							};
							thrownValue.then(lanes, lanes);
							break a;
						case 3:
							workInProgressSuspendedReason = 7;
							break a;
						case 4:
							workInProgressSuspendedReason = 5;
							break a;
						case 7:
							isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes)) : (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, lanes, thrownValue, 7));
							break;
						case 5:
							var resource = null;
							switch (workInProgress.tag) {
								case 26: resource = workInProgress.memoizedState;
								case 5:
								case 27:
									var hostFiber = workInProgress;
									if (resource ? preloadResource(resource) : hostFiber.stateNode.complete) {
										workInProgressSuspendedReason = 0;
										workInProgressThrownValue = null;
										var sibling = hostFiber.sibling;
										if (null !== sibling) workInProgress = sibling;
										else {
											var returnFiber = hostFiber.return;
											null !== returnFiber ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
										}
										break b;
									}
							}
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 5);
							break;
						case 6:
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 6);
							break;
						case 8:
							resetWorkInProgressStack();
							workInProgressRootExitStatus = 6;
							break a;
						default: throw Error(formatProdErrorMessage(462));
					}
				}
				workLoopConcurrentByScheduler();
				break;
			} catch (thrownValue$186) {
				handleThrow(root, thrownValue$186);
			}
		while (1);
		lastContextDependency = currentlyRenderingFiber$1 = null;
		ReactSharedInternals.H = prevDispatcher;
		ReactSharedInternals.A = prevAsyncDispatcher;
		executionContext = prevExecutionContext;
		if (null !== workInProgress) return 0;
		workInProgressRoot = null;
		workInProgressRootRenderLanes = 0;
		finishQueueingConcurrentUpdates();
		return workInProgressRootExitStatus;
	}
	function workLoopConcurrentByScheduler() {
		for (; null !== workInProgress && !shouldYield();) performUnitOfWork(workInProgress);
	}
	function performUnitOfWork(unitOfWork) {
		var next = beginWork(unitOfWork.alternate, unitOfWork, entangledRenderLanes);
		unitOfWork.memoizedProps = unitOfWork.pendingProps;
		null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
	}
	function replaySuspendedUnitOfWork(unitOfWork) {
		var next = unitOfWork;
		var current = next.alternate;
		switch (next.tag) {
			case 15:
			case 0:
				next = replayFunctionComponent(current, next, next.pendingProps, next.type, void 0, workInProgressRootRenderLanes);
				break;
			case 11:
				next = replayFunctionComponent(current, next, next.pendingProps, next.type.render, next.ref, workInProgressRootRenderLanes);
				break;
			case 5:
				resetHooksOnUnwind(next);
				var fiber = next;
				fiber === hydrationParentFiber && (isHydrating ? (popToNextHostParent(fiber), 5 === fiber.tag && null != fiber.stateNode && (nextHydratableInstance = fiber.stateNode)) : (popToNextHostParent(fiber), isHydrating = !0));
			default: unwindInterruptedWork(current, next), next = workInProgress = resetWorkInProgress(next, entangledRenderLanes), next = beginWork(current, next, entangledRenderLanes);
		}
		unitOfWork.memoizedProps = unitOfWork.pendingProps;
		null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
	}
	function throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, suspendedReason) {
		lastContextDependency = currentlyRenderingFiber$1 = null;
		resetHooksOnUnwind(unitOfWork);
		thenableState$1 = null;
		thenableIndexCounter$1 = 0;
		var returnFiber = unitOfWork.return;
		try {
			if (throwException(root, returnFiber, unitOfWork, thrownValue, workInProgressRootRenderLanes)) {
				workInProgressRootExitStatus = 1;
				logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
				workInProgress = null;
				return;
			}
		} catch (error) {
			if (null !== returnFiber) throw workInProgress = returnFiber, error;
			workInProgressRootExitStatus = 1;
			logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
			workInProgress = null;
			return;
		}
		if (unitOfWork.flags & 32768) {
			if (isHydrating || 1 === suspendedReason) root = !0;
			else if (workInProgressRootIsPrerendering || 0 !== (workInProgressRootRenderLanes & 536870912)) root = !1;
			else if (workInProgressRootDidSkipSuspendedSiblings = root = !0, 2 === suspendedReason || 9 === suspendedReason || 3 === suspendedReason || 6 === suspendedReason) suspendedReason = suspenseHandlerStackCursor.current, null !== suspendedReason && 13 === suspendedReason.tag && (suspendedReason.flags |= 16384);
			unwindUnitOfWork(unitOfWork, root);
		} else completeUnitOfWork(unitOfWork);
	}
	function completeUnitOfWork(unitOfWork) {
		var completedWork = unitOfWork;
		do {
			if (0 !== (completedWork.flags & 32768)) {
				unwindUnitOfWork(completedWork, workInProgressRootDidSkipSuspendedSiblings);
				return;
			}
			unitOfWork = completedWork.return;
			var next = completeWork(completedWork.alternate, completedWork, entangledRenderLanes);
			if (null !== next) {
				workInProgress = next;
				return;
			}
			completedWork = completedWork.sibling;
			if (null !== completedWork) {
				workInProgress = completedWork;
				return;
			}
			workInProgress = completedWork = unitOfWork;
		} while (null !== completedWork);
		0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 5);
	}
	function unwindUnitOfWork(unitOfWork, skipSiblings) {
		do {
			var next = unwindWork(unitOfWork.alternate, unitOfWork);
			if (null !== next) {
				next.flags &= 32767;
				workInProgress = next;
				return;
			}
			next = unitOfWork.return;
			null !== next && (next.flags |= 32768, next.subtreeFlags = 0, next.deletions = null);
			if (!skipSiblings && (unitOfWork = unitOfWork.sibling, null !== unitOfWork)) {
				workInProgress = unitOfWork;
				return;
			}
			workInProgress = unitOfWork = next;
		} while (null !== unitOfWork);
		workInProgressRootExitStatus = 6;
		workInProgress = null;
	}
	function completeRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedState) {
		root.cancelPendingCommit = null;
		do
			flushPendingEffects();
		while (0 !== pendingEffectsStatus);
		if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
		if (null !== finishedWork) {
			if (finishedWork === root.current) throw Error(formatProdErrorMessage(177));
			root === workInProgressRoot && (workInProgress = workInProgressRoot = null, workInProgressRootRenderLanes = 0);
			pendingFinishedWork = finishedWork;
			pendingEffectsRoot = root;
			pendingEffectsLanes = lanes;
			pendingPassiveTransitions = transitions;
			pendingRecoverableErrors = recoverableErrors;
			commitRoot(root, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState);
		}
	}
	function commitRoot(root, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState) {
		var remainingLanes = finishedWork.lanes | finishedWork.childLanes;
		pendingEffectsRemainingLanes = remainingLanes;
		remainingLanes |= concurrentlyUpdatedLanes;
		markRootFinished(root, lanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes);
		pendingViewTransitionEvents = null;
		(lanes & 335544064) === lanes ? (pendingTransitionTypes = claimQueuedTransitionTypes(root), spawnedLane = 10262) : (pendingTransitionTypes = null, spawnedLane = 10256);
		0 !== (finishedWork.subtreeFlags & spawnedLane) || 0 !== (finishedWork.flags & spawnedLane) ? (root.callbackNode = null, root.callbackPriority = 0, scheduleCallback$1(NormalPriority$1, function() {
			flushPassiveEffects();
			return null;
		})) : (root.callbackNode = null, root.callbackPriority = 0);
		shouldStartViewTransition = !1;
		spawnedLane = 0 !== (finishedWork.flags & 13878);
		if (0 !== (finishedWork.subtreeFlags & 13878) || spawnedLane) {
			spawnedLane = ReactSharedInternals.T;
			ReactSharedInternals.T = null;
			updatedLanes = ReactDOMSharedInternals.p;
			ReactDOMSharedInternals.p = 2;
			suspendedRetryLanes = executionContext;
			executionContext |= 4;
			try {
				commitBeforeMutationEffects(root, finishedWork, lanes);
			} finally {
				executionContext = suspendedRetryLanes, ReactDOMSharedInternals.p = updatedLanes, ReactSharedInternals.T = spawnedLane;
			}
		}
		pendingEffectsStatus = 1;
		shouldStartViewTransition ? pendingViewTransition = startViewTransition(suspendedState, root.containerInfo, pendingTransitionTypes, flushMutationEffects, flushLayoutEffects, flushAfterMutationEffects, flushSpawnedWork, flushPassiveEffects, reportViewTransitionError, null, null) : (flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork());
	}
	function reportViewTransitionError(error) {
		if (0 !== pendingEffectsStatus) (0, pendingEffectsRoot.onRecoverableError)(error, { componentStack: null });
	}
	function flushAfterMutationEffects() {
		3 === pendingEffectsStatus && (pendingEffectsStatus = 0, commitAfterMutationEffectsOnFiber(pendingFinishedWork, pendingEffectsRoot), pendingEffectsStatus = 4);
	}
	function flushMutationEffects() {
		if (1 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, rootMutationHasEffect = 0 !== (finishedWork.flags & 13878);
			if (0 !== (finishedWork.subtreeFlags & 13878) || rootMutationHasEffect) {
				rootMutationHasEffect = ReactSharedInternals.T;
				ReactSharedInternals.T = null;
				var previousPriority = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				var prevExecutionContext = executionContext;
				executionContext |= 4;
				try {
					inUpdateViewTransition = rootViewTransitionAffected = !1;
					commitMutationEffectsOnFiber(finishedWork, root, lanes);
					lanes = selectionInformation;
					var curFocusedElem = getActiveElementDeep(root.containerInfo), priorFocusedElem = lanes.focusedElem, priorSelectionRange = lanes.selectionRange;
					if (curFocusedElem !== priorFocusedElem && priorFocusedElem && priorFocusedElem.ownerDocument && containsNode(priorFocusedElem.ownerDocument.documentElement, priorFocusedElem)) {
						if (null !== priorSelectionRange && hasSelectionCapabilities(priorFocusedElem)) {
							var start = priorSelectionRange.start, end = priorSelectionRange.end;
							void 0 === end && (end = start);
							if ("selectionStart" in priorFocusedElem) priorFocusedElem.selectionStart = start, priorFocusedElem.selectionEnd = Math.min(end, priorFocusedElem.value.length);
							else {
								var doc = priorFocusedElem.ownerDocument || document, win = doc && doc.defaultView || window;
								if (win.getSelection) {
									var selection = win.getSelection(), length = priorFocusedElem.textContent.length, start$jscomp$0 = Math.min(priorSelectionRange.start, length), end$jscomp$0 = void 0 === priorSelectionRange.end ? start$jscomp$0 : Math.min(priorSelectionRange.end, length);
									!selection.extend && start$jscomp$0 > end$jscomp$0 && (curFocusedElem = end$jscomp$0, end$jscomp$0 = start$jscomp$0, start$jscomp$0 = curFocusedElem);
									var startMarker = getNodeForCharacterOffset(priorFocusedElem, start$jscomp$0), endMarker = getNodeForCharacterOffset(priorFocusedElem, end$jscomp$0);
									if (startMarker && endMarker && (1 !== selection.rangeCount || selection.anchorNode !== startMarker.node || selection.anchorOffset !== startMarker.offset || selection.focusNode !== endMarker.node || selection.focusOffset !== endMarker.offset)) {
										var range = doc.createRange();
										range.setStart(startMarker.node, startMarker.offset);
										selection.removeAllRanges();
										start$jscomp$0 > end$jscomp$0 ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
									}
								}
							}
						}
						doc = [];
						for (selection = priorFocusedElem; selection = selection.parentNode;) 1 === selection.nodeType && doc.push({
							element: selection,
							left: selection.scrollLeft,
							top: selection.scrollTop
						});
						"function" === typeof priorFocusedElem.focus && priorFocusedElem.focus();
						for (priorFocusedElem = 0; priorFocusedElem < doc.length; priorFocusedElem++) {
							var info = doc[priorFocusedElem];
							info.element.scrollLeft = info.left;
							info.element.scrollTop = info.top;
						}
					}
					_enabled = !!eventsEnabled;
					selectionInformation = eventsEnabled = null;
				} finally {
					executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootMutationHasEffect;
				}
			}
			root.current = finishedWork;
			pendingEffectsStatus = 2;
		}
	}
	function flushLayoutEffects() {
		if (2 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootHasLayoutEffect = 0 !== (finishedWork.flags & 8772);
			if (0 !== (finishedWork.subtreeFlags & 8772) || rootHasLayoutEffect) {
				rootHasLayoutEffect = ReactSharedInternals.T;
				ReactSharedInternals.T = null;
				var previousPriority = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				var prevExecutionContext = executionContext;
				executionContext |= 4;
				try {
					commitLayoutEffectOnFiber(root, finishedWork.alternate, finishedWork);
				} finally {
					executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootHasLayoutEffect;
				}
			}
			pendingEffectsStatus = 3;
		}
	}
	function flushSpawnedWork() {
		if (4 === pendingEffectsStatus || 3 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var committedViewTransition = pendingViewTransition;
			pendingViewTransition = null;
			requestPaint();
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors, passiveSubtreeMask = (lanes & 335544064) === lanes ? 10262 : 10256;
			0 !== (finishedWork.subtreeFlags & passiveSubtreeMask) || 0 !== (finishedWork.flags & passiveSubtreeMask) ? pendingEffectsStatus = 5 : (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, releaseRootPooledCache(root, root.pendingLanes));
			passiveSubtreeMask = root.pendingLanes;
			0 === passiveSubtreeMask && (legacyErrorBoundariesThatAlreadyFailed = null);
			lanesToEventPriority(lanes);
			finishedWork = finishedWork.stateNode;
			if (injectedHook && "function" === typeof injectedHook.onCommitFiberRoot) try {
				injectedHook.onCommitFiberRoot(rendererID, finishedWork, void 0, 128 === (finishedWork.current.flags & 128));
			} catch (err) {}
			if (null !== recoverableErrors) {
				finishedWork = ReactSharedInternals.T;
				passiveSubtreeMask = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				ReactSharedInternals.T = null;
				try {
					for (var onRecoverableError = root.onRecoverableError, i = 0; i < recoverableErrors.length; i++) {
						var recoverableError = recoverableErrors[i];
						onRecoverableError(recoverableError.value, { componentStack: recoverableError.stack });
					}
				} finally {
					ReactSharedInternals.T = finishedWork, ReactDOMSharedInternals.p = passiveSubtreeMask;
				}
			}
			recoverableErrors = pendingViewTransitionEvents;
			onRecoverableError = pendingTransitionTypes;
			pendingTransitionTypes = null;
			if (null !== recoverableErrors && (pendingViewTransitionEvents = null, null === onRecoverableError && (onRecoverableError = []), null !== committedViewTransition)) for (recoverableError = 0; recoverableError < recoverableErrors.length; recoverableError++) finishedWork = (0, recoverableErrors[recoverableError])(onRecoverableError), void 0 !== finishedWork && committedViewTransition.finished.finally(finishedWork);
			0 !== (pendingEffectsLanes & 3) && flushPendingEffects();
			ensureRootIsScheduled(root);
			passiveSubtreeMask = root.pendingLanes;
			0 !== (lanes & 261930) && 0 !== (passiveSubtreeMask & 42) ? root === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root) : (nestedUpdateCount = 0, rootWithNestedUpdates = null);
			flushSyncWorkAcrossRoots_impl(0, !1);
		}
	}
	function releaseRootPooledCache(root, remainingLanes) {
		0 === (root.pooledCacheLanes &= remainingLanes) && (remainingLanes = root.pooledCache, null != remainingLanes && (root.pooledCache = null, releaseCache(remainingLanes)));
	}
	function flushPendingEffects() {
		null !== pendingViewTransition && (pendingViewTransition.skipTransition(), pendingViewTransition = null);
		flushMutationEffects();
		flushLayoutEffects();
		flushSpawnedWork();
		return flushPassiveEffects();
	}
	function flushPassiveEffects() {
		if (5 !== pendingEffectsStatus) return !1;
		var root = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
		pendingEffectsRemainingLanes = 0;
		var renderPriority = lanesToEventPriority(pendingEffectsLanes), prevTransition = ReactSharedInternals.T, previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 32 > renderPriority ? 32 : renderPriority;
			ReactSharedInternals.T = null;
			renderPriority = pendingPassiveTransitions;
			pendingPassiveTransitions = null;
			var root$jscomp$0 = pendingEffectsRoot, lanes = pendingEffectsLanes;
			pendingEffectsStatus = 0;
			pendingFinishedWork = pendingEffectsRoot = null;
			pendingEffectsLanes = 0;
			if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(331));
			var prevExecutionContext = executionContext;
			executionContext |= 4;
			commitPassiveUnmountOnFiber(root$jscomp$0.current);
			commitPassiveMountOnFiber(root$jscomp$0, root$jscomp$0.current, lanes, renderPriority);
			executionContext = prevExecutionContext;
			flushSyncWorkAcrossRoots_impl(0, !1);
			if (injectedHook && "function" === typeof injectedHook.onPostCommitFiberRoot) try {
				injectedHook.onPostCommitFiberRoot(rendererID, root$jscomp$0);
			} catch (err) {}
			return !0;
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition, releaseRootPooledCache(root, remainingLanes);
		}
	}
	function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
		sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
		sourceFiber = createRootErrorUpdate(rootFiber.stateNode, sourceFiber, 2);
		rootFiber = enqueueUpdate(rootFiber, sourceFiber, 2);
		null !== rootFiber && (markRootUpdated$1(rootFiber, 2), ensureRootIsScheduled(rootFiber));
	}
	function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
		if (3 === sourceFiber.tag) captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
		else for (; null !== nearestMountedAncestor;) {
			if (3 === nearestMountedAncestor.tag) {
				captureCommitPhaseErrorOnRoot(nearestMountedAncestor, sourceFiber, error);
				break;
			} else if (1 === nearestMountedAncestor.tag) {
				var instance = nearestMountedAncestor.stateNode;
				if ("function" === typeof nearestMountedAncestor.type.getDerivedStateFromError || "function" === typeof instance.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(instance))) {
					sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
					error = createClassErrorUpdate(2);
					instance = enqueueUpdate(nearestMountedAncestor, error, 2);
					null !== instance && (initializeClassErrorUpdate(error, instance, nearestMountedAncestor, sourceFiber), markRootUpdated$1(instance, 2), ensureRootIsScheduled(instance));
					break;
				}
			}
			nearestMountedAncestor = nearestMountedAncestor.return;
		}
	}
	function attachPingListener(root, wakeable, lanes) {
		var pingCache = root.pingCache;
		if (null === pingCache) {
			pingCache = root.pingCache = new PossiblyWeakMap();
			var threadIDs = /* @__PURE__ */ new Set();
			pingCache.set(wakeable, threadIDs);
		} else threadIDs = pingCache.get(wakeable), void 0 === threadIDs && (threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs));
		threadIDs.has(lanes) || (workInProgressRootDidAttachPingListener = !0, threadIDs.add(lanes), root = pingSuspendedRoot.bind(null, root, wakeable, lanes), wakeable.then(root, root));
	}
	function pingSuspendedRoot(root, wakeable, pingedLanes) {
		var pingCache = root.pingCache;
		null !== pingCache && pingCache.delete(wakeable);
		root.pingedLanes |= root.suspendedLanes & pingedLanes;
		root.warmLanes &= ~pingedLanes;
		workInProgressRoot === root && (workInProgressRootRenderLanes & pingedLanes) === pingedLanes && (4 === workInProgressRootExitStatus || 3 === workInProgressRootExitStatus && (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes && 300 > now() - globalMostRecentFallbackTime ? 0 === (executionContext & 2) ? prepareFreshStack(root, 0) : workInProgressRootPingedLanes |= pingedLanes : workInProgressRootPingedLanes |= pingedLanes, workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = 0));
		ensureRootIsScheduled(root);
	}
	function retryTimedOutBoundary(boundaryFiber, retryLane) {
		0 === retryLane && (retryLane = claimNextRetryLane());
		boundaryFiber = enqueueConcurrentRenderForLane(boundaryFiber, retryLane);
		null !== boundaryFiber && (markRootUpdated$1(boundaryFiber, retryLane), ensureRootIsScheduled(boundaryFiber));
	}
	function retryDehydratedSuspenseBoundary(boundaryFiber) {
		var suspenseState = boundaryFiber.memoizedState, retryLane = 0;
		null !== suspenseState && (retryLane = suspenseState.retryLane);
		retryTimedOutBoundary(boundaryFiber, retryLane);
	}
	function resolveRetryWakeable(boundaryFiber, wakeable) {
		var retryLane = 0;
		switch (boundaryFiber.tag) {
			case 31:
			case 13:
				var retryCache = boundaryFiber.stateNode;
				var suspenseState = boundaryFiber.memoizedState;
				null !== suspenseState && (retryLane = suspenseState.retryLane);
				break;
			case 19:
				retryCache = boundaryFiber.stateNode;
				break;
			case 22:
				retryCache = boundaryFiber.stateNode._retryCache;
				break;
			default: throw Error(formatProdErrorMessage(314));
		}
		null !== retryCache && retryCache.delete(wakeable);
		retryTimedOutBoundary(boundaryFiber, retryLane);
	}
	function scheduleCallback$1(priorityLevel, callback) {
		return scheduleCallback$3(priorityLevel, callback);
	}
	var firstScheduledRoot = null, lastScheduledRoot = null, didScheduleMicrotask = !1, mightHavePendingSyncWork = !1, isFlushingWork = !1, currentEventTransitionLane = 0;
	function ensureRootIsScheduled(root) {
		root !== lastScheduledRoot && null === root.next && (null === lastScheduledRoot ? firstScheduledRoot = lastScheduledRoot = root : lastScheduledRoot = lastScheduledRoot.next = root);
		mightHavePendingSyncWork = !0;
		didScheduleMicrotask || (didScheduleMicrotask = !0, scheduleImmediateRootScheduleTask());
	}
	function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
		if (!isFlushingWork && mightHavePendingSyncWork) {
			isFlushingWork = !0;
			do {
				var didPerformSomeWork = !1;
				for (var root$190 = firstScheduledRoot; null !== root$190;) {
					if (!onlyLegacy) if (0 !== syncTransitionLanes) {
						var pendingLanes = root$190.pendingLanes;
						if (0 === pendingLanes) var JSCompiler_inline_result = 0;
						else {
							var suspendedLanes = root$190.suspendedLanes, pingedLanes = root$190.pingedLanes;
							JSCompiler_inline_result = (1 << 31 - clz32(42 | syncTransitionLanes) + 1) - 1;
							JSCompiler_inline_result &= pendingLanes & ~(suspendedLanes & ~pingedLanes);
							JSCompiler_inline_result = JSCompiler_inline_result & 0xc000095 ? JSCompiler_inline_result & 0xc000095 | 1 : JSCompiler_inline_result ? JSCompiler_inline_result | 2 : 0;
						}
						0 !== JSCompiler_inline_result && (didPerformSomeWork = !0, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
					} else JSCompiler_inline_result = workInProgressRootRenderLanes, JSCompiler_inline_result = getNextLanes(root$190, root$190 === workInProgressRoot ? JSCompiler_inline_result : 0, null !== root$190.cancelPendingCommit || -1 !== root$190.timeoutHandle), 0 === (JSCompiler_inline_result & 3) || checkIfRootIsPrerendering(root$190, JSCompiler_inline_result) || (didPerformSomeWork = !0, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
					root$190 = root$190.next;
				}
			} while (didPerformSomeWork);
			isFlushingWork = !1;
		}
	}
	function processRootScheduleInImmediateTask() {
		processRootScheduleInMicrotask();
	}
	function processRootScheduleInMicrotask() {
		mightHavePendingSyncWork = didScheduleMicrotask = !1;
		var syncTransitionLanes = 0;
		0 !== currentEventTransitionLane && shouldAttemptEagerTransition() && (syncTransitionLanes = currentEventTransitionLane);
		for (var currentTime = now(), prev = null, root = firstScheduledRoot; null !== root;) {
			var next = root.next, nextLanes = scheduleTaskForRootDuringMicrotask(root, currentTime);
			if (0 === nextLanes) root.next = null, null === prev ? firstScheduledRoot = next : prev.next = next, null === next && (lastScheduledRoot = prev);
			else if (prev = root, 0 !== syncTransitionLanes || 0 !== (nextLanes & 3)) mightHavePendingSyncWork = !0;
			root = next;
		}
		0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus || flushSyncWorkAcrossRoots_impl(syncTransitionLanes, !1);
		0 !== currentEventTransitionLane && (currentEventTransitionLane = 0);
	}
	function scheduleTaskForRootDuringMicrotask(root, currentTime) {
		for (var suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes, expirationTimes = root.expirationTimes, lanes = root.pendingLanes & -62914561; 0 < lanes;) {
			var index$5 = 31 - clz32(lanes), lane = 1 << index$5, expirationTime = expirationTimes[index$5];
			if (-1 === expirationTime) {
				if (0 === (lane & suspendedLanes) || 0 !== (lane & pingedLanes)) expirationTimes[index$5] = computeExpirationTime(lane, currentTime);
			} else expirationTime <= currentTime && (root.expiredLanes |= lane);
			lanes &= ~lane;
		}
		currentTime = workInProgressRoot;
		suspendedLanes = workInProgressRootRenderLanes;
		suspendedLanes = getNextLanes(root, root === currentTime ? suspendedLanes : 0, null !== root.cancelPendingCommit || -1 !== root.timeoutHandle);
		pingedLanes = root.callbackNode;
		if (0 === suspendedLanes || root === currentTime && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root.cancelPendingCommit) return null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes), root.callbackNode = null, root.callbackPriority = 0;
		if (0 === (suspendedLanes & 3) || checkIfRootIsPrerendering(root, suspendedLanes)) {
			currentTime = suspendedLanes & -suspendedLanes;
			if (currentTime === root.callbackPriority) return currentTime;
			null !== pingedLanes && cancelCallback$1(pingedLanes);
			switch (lanesToEventPriority(suspendedLanes)) {
				case 2:
				case 8:
					suspendedLanes = UserBlockingPriority;
					break;
				case 32:
					suspendedLanes = NormalPriority$1;
					break;
				case 268435456:
					suspendedLanes = IdlePriority;
					break;
				default: suspendedLanes = NormalPriority$1;
			}
			pingedLanes = performWorkOnRootViaSchedulerTask.bind(null, root);
			suspendedLanes = scheduleCallback$3(suspendedLanes, pingedLanes);
			root.callbackPriority = currentTime;
			root.callbackNode = suspendedLanes;
			return currentTime;
		}
		null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes);
		root.callbackPriority = 2;
		root.callbackNode = null;
		return 2;
	}
	function performWorkOnRootViaSchedulerTask(root, didTimeout) {
		if (0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus) return root.callbackNode = null, root.callbackPriority = 0, null;
		var originalCallbackNode = root.callbackNode;
		if (flushPendingEffects() && root.callbackNode !== originalCallbackNode) return null;
		var workInProgressRootRenderLanes$jscomp$0 = workInProgressRootRenderLanes;
		workInProgressRootRenderLanes$jscomp$0 = getNextLanes(root, root === workInProgressRoot ? workInProgressRootRenderLanes$jscomp$0 : 0, null !== root.cancelPendingCommit || -1 !== root.timeoutHandle);
		if (0 === workInProgressRootRenderLanes$jscomp$0) return null;
		performWorkOnRoot(root, workInProgressRootRenderLanes$jscomp$0, didTimeout);
		scheduleTaskForRootDuringMicrotask(root, now());
		return null != root.callbackNode && root.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root) : null;
	}
	function performSyncWorkOnRoot(root, lanes) {
		if (flushPendingEffects()) return null;
		performWorkOnRoot(root, lanes, !0);
	}
	function scheduleImmediateRootScheduleTask() {
		scheduleMicrotask(function() {
			0 !== (executionContext & 6) ? scheduleCallback$3(ImmediatePriority, processRootScheduleInImmediateTask) : processRootScheduleInMicrotask();
		});
	}
	function requestTransitionLane() {
		if (0 === currentEventTransitionLane) {
			var actionScopeLane = currentEntangledLane;
			0 === actionScopeLane && (actionScopeLane = nextTransitionUpdateLane, nextTransitionUpdateLane <<= 1, 0 === (nextTransitionUpdateLane & 261888) && (nextTransitionUpdateLane = 256));
			currentEventTransitionLane = actionScopeLane;
		}
		return currentEventTransitionLane;
	}
	function coerceFormActionProp(actionProp) {
		return null == actionProp || "symbol" === typeof actionProp || "boolean" === typeof actionProp ? null : "function" === typeof actionProp ? actionProp : sanitizeURL(actionProp);
	}
	function extractEvents$1(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget) {
		if ("submit" === domEventName && maybeTargetInst && maybeTargetInst.stateNode === nativeEventTarget) {
			var action = coerceFormActionProp((nativeEventTarget[internalPropsKey] || null).action), submitter = nativeEvent.submitter;
			submitter && (domEventName = (domEventName = submitter[internalPropsKey] || null) ? coerceFormActionProp(domEventName.formAction) : submitter.getAttribute("formAction"), null !== domEventName && (action = domEventName, submitter = null));
			var event = new SyntheticEvent("action", "action", null, nativeEvent, nativeEventTarget);
			dispatchQueue.push({
				event,
				listeners: [{
					instance: null,
					listener: function() {
						if (nativeEvent.defaultPrevented) {
							if (0 !== currentEventTransitionLane) {
								var formData = new FormData(nativeEventTarget, submitter);
								startHostTransition(maybeTargetInst, {
									pending: !0,
									data: formData,
									method: nativeEventTarget.method,
									action
								}, null, formData);
							}
						} else "function" === typeof action && (event.preventDefault(), formData = new FormData(nativeEventTarget, submitter), startHostTransition(maybeTargetInst, {
							pending: !0,
							data: formData,
							method: nativeEventTarget.method,
							action
						}, action, formData));
					},
					currentTarget: nativeEventTarget
				}]
			});
		}
	}
	for (var i$jscomp$inline_1667 = 0; i$jscomp$inline_1667 < simpleEventPluginEvents.length; i$jscomp$inline_1667++) {
		var eventName$jscomp$inline_1668 = simpleEventPluginEvents[i$jscomp$inline_1667];
		registerSimpleEvent(eventName$jscomp$inline_1668.toLowerCase(), "on" + (eventName$jscomp$inline_1668[0].toUpperCase() + eventName$jscomp$inline_1668.slice(1)));
	}
	registerSimpleEvent(ANIMATION_END, "onAnimationEnd");
	registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration");
	registerSimpleEvent(ANIMATION_START, "onAnimationStart");
	registerSimpleEvent("dblclick", "onDoubleClick");
	registerSimpleEvent("focusin", "onFocus");
	registerSimpleEvent("focusout", "onBlur");
	registerSimpleEvent(TRANSITION_RUN, "onTransitionRun");
	registerSimpleEvent(TRANSITION_START, "onTransitionStart");
	registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel");
	registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
	registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]);
	registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]);
	registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]);
	registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
	registerTwoPhaseEvent("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
	registerTwoPhaseEvent("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
	registerTwoPhaseEvent("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]);
	registerTwoPhaseEvent("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
	registerTwoPhaseEvent("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
	registerTwoPhaseEvent("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var mediaEventTypes = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), nonDelegatedEvents = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mediaEventTypes));
	function processDispatchQueue(dispatchQueue, eventSystemFlags) {
		eventSystemFlags = 0 !== (eventSystemFlags & 4);
		for (var i = 0; i < dispatchQueue.length; i++) {
			var _dispatchQueue$i = dispatchQueue[i], event = _dispatchQueue$i.event;
			_dispatchQueue$i = _dispatchQueue$i.listeners;
			a: {
				var previousInstance = void 0;
				if (eventSystemFlags) for (var i$jscomp$0 = _dispatchQueue$i.length - 1; 0 <= i$jscomp$0; i$jscomp$0--) {
					var _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget;
					_dispatchListeners$i = _dispatchListeners$i.listener;
					if (instance !== previousInstance && event.isPropagationStopped()) break a;
					previousInstance = _dispatchListeners$i;
					event.currentTarget = currentTarget;
					try {
						previousInstance(event);
					} catch (error) {
						reportGlobalError(error);
					}
					event.currentTarget = null;
					previousInstance = instance;
				}
				else for (i$jscomp$0 = 0; i$jscomp$0 < _dispatchQueue$i.length; i$jscomp$0++) {
					_dispatchListeners$i = _dispatchQueue$i[i$jscomp$0];
					instance = _dispatchListeners$i.instance;
					currentTarget = _dispatchListeners$i.currentTarget;
					_dispatchListeners$i = _dispatchListeners$i.listener;
					if (instance !== previousInstance && event.isPropagationStopped()) break a;
					previousInstance = _dispatchListeners$i;
					event.currentTarget = currentTarget;
					try {
						previousInstance(event);
					} catch (error) {
						reportGlobalError(error);
					}
					event.currentTarget = null;
					previousInstance = instance;
				}
			}
		}
	}
	function listenToNonDelegatedEvent(domEventName, targetElement) {
		var JSCompiler_inline_result = targetElement[internalEventHandlersKey];
		void 0 === JSCompiler_inline_result && (JSCompiler_inline_result = targetElement[internalEventHandlersKey] = /* @__PURE__ */ new Set());
		var listenerSetKey = domEventName + "__bubble";
		JSCompiler_inline_result.has(listenerSetKey) || (addTrappedEventListener(targetElement, domEventName, 2, !1), JSCompiler_inline_result.add(listenerSetKey));
	}
	function listenToNativeEvent(domEventName, isCapturePhaseListener, target) {
		var eventSystemFlags = 0;
		isCapturePhaseListener && (eventSystemFlags |= 4);
		addTrappedEventListener(target, domEventName, eventSystemFlags, isCapturePhaseListener);
	}
	var listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
	function listenToAllSupportedEvents(rootContainerElement) {
		if (!rootContainerElement[listeningMarker]) {
			rootContainerElement[listeningMarker] = !0;
			allNativeEvents.forEach(function(domEventName) {
				"selectionchange" !== domEventName && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, !1, rootContainerElement), listenToNativeEvent(domEventName, !0, rootContainerElement));
			});
			var ownerDocument = 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
			null === ownerDocument || ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = !0, listenToNativeEvent("selectionchange", !1, ownerDocument));
		}
	}
	function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener) {
		switch (getEventPriority(domEventName)) {
			case 2:
				var listenerWrapper = dispatchDiscreteEvent;
				break;
			case 8:
				listenerWrapper = dispatchContinuousEvent;
				break;
			default: listenerWrapper = dispatchEvent;
		}
		eventSystemFlags = listenerWrapper.bind(null, domEventName, eventSystemFlags, targetContainer);
		listenerWrapper = void 0;
		!passiveBrowserEventsSupported || "touchstart" !== domEventName && "touchmove" !== domEventName && "wheel" !== domEventName || (listenerWrapper = !0);
		isCapturePhaseListener ? void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
			capture: !0,
			passive: listenerWrapper
		}) : targetContainer.addEventListener(domEventName, eventSystemFlags, !0) : void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, { passive: listenerWrapper }) : targetContainer.addEventListener(domEventName, eventSystemFlags, !1);
	}
	function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst$jscomp$0, targetContainer) {
		var ancestorInst = targetInst$jscomp$0;
		if (0 === (eventSystemFlags & 1) && 0 === (eventSystemFlags & 2) && null !== targetInst$jscomp$0) a: for (;;) {
			if (null === targetInst$jscomp$0) return;
			var nodeTag = targetInst$jscomp$0.tag;
			if (3 === nodeTag || 4 === nodeTag) {
				var container = targetInst$jscomp$0.stateNode.containerInfo;
				if (container === targetContainer) break;
				if (4 === nodeTag) for (nodeTag = targetInst$jscomp$0.return; null !== nodeTag;) {
					var grandTag = nodeTag.tag;
					if ((3 === grandTag || 4 === grandTag) && nodeTag.stateNode.containerInfo === targetContainer) return;
					nodeTag = nodeTag.return;
				}
				for (; null !== container;) {
					nodeTag = getClosestInstanceFromNode(container);
					if (null === nodeTag) return;
					grandTag = nodeTag.tag;
					if (5 === grandTag || 6 === grandTag || 26 === grandTag || 27 === grandTag) {
						targetInst$jscomp$0 = ancestorInst = nodeTag;
						continue a;
					}
					container = container.parentNode;
				}
			}
			targetInst$jscomp$0 = targetInst$jscomp$0.return;
		}
		batchedUpdates$1(function() {
			var targetInst = ancestorInst, nativeEventTarget = getEventTarget(nativeEvent), dispatchQueue = [];
			a: {
				var reactName = topLevelEventsToReactNames.get(domEventName);
				if (void 0 !== reactName) {
					var SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
					switch (domEventName) {
						case "keypress": if (0 === getEventCharCode(nativeEvent)) break a;
						case "keydown":
						case "keyup":
							SyntheticEventCtor = SyntheticKeyboardEvent;
							break;
						case "focusin":
							reactEventType = "focus";
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "focusout":
							reactEventType = "blur";
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "beforeblur":
						case "afterblur":
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "click": if (2 === nativeEvent.button) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							SyntheticEventCtor = SyntheticMouseEvent;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							SyntheticEventCtor = SyntheticDragEvent;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							SyntheticEventCtor = SyntheticTouchEvent;
							break;
						case ANIMATION_END:
						case ANIMATION_ITERATION:
						case ANIMATION_START:
							SyntheticEventCtor = SyntheticAnimationEvent;
							break;
						case TRANSITION_END:
							SyntheticEventCtor = SyntheticTransitionEvent;
							break;
						case "scroll":
						case "scrollend":
							SyntheticEventCtor = SyntheticUIEvent;
							break;
						case "wheel":
							SyntheticEventCtor = SyntheticWheelEvent;
							break;
						case "copy":
						case "cut":
						case "paste":
							SyntheticEventCtor = SyntheticClipboardEvent;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							SyntheticEventCtor = SyntheticPointerEvent;
							break;
						case "submit":
							SyntheticEventCtor = SyntheticSubmitEvent;
							break;
						case "toggle":
						case "beforetoggle": SyntheticEventCtor = SyntheticToggleEvent;
					}
					var inCapturePhase = 0 !== (eventSystemFlags & 4), accumulateTargetOnly = !inCapturePhase && ("scroll" === domEventName || "scrollend" === domEventName), reactEventName = inCapturePhase ? null !== reactName ? reactName + "Capture" : null : reactName;
					inCapturePhase = [];
					for (var instance = targetInst, lastHostComponent; null !== instance;) {
						var _instance = instance;
						lastHostComponent = _instance.stateNode;
						_instance = _instance.tag;
						5 !== _instance && 26 !== _instance && 27 !== _instance || null === lastHostComponent || null === reactEventName || (_instance = getListener(instance, reactEventName), null != _instance && inCapturePhase.push(createDispatchListener(instance, _instance, lastHostComponent)));
						if (accumulateTargetOnly) break;
						instance = instance.return;
					}
					0 < inCapturePhase.length && (reactName = new SyntheticEventCtor(reactName, reactEventType, null, nativeEvent, nativeEventTarget), dispatchQueue.push({
						event: reactName,
						listeners: inCapturePhase
					}));
				}
			}
			if (0 === (eventSystemFlags & 7)) {
				a: {
					SyntheticEventCtor = "mouseover" === domEventName || "pointerover" === domEventName;
					reactName = "mouseout" === domEventName || "pointerout" === domEventName;
					if (SyntheticEventCtor && nativeEvent !== currentReplayingEvent && (reactEventType = nativeEvent.relatedTarget || nativeEvent.fromElement) && (getClosestInstanceFromNode(reactEventType) || reactEventType[internalContainerInstanceKey])) break a;
					if (reactName || SyntheticEventCtor) {
						reactEventType = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget : (SyntheticEventCtor = nativeEventTarget.ownerDocument) ? SyntheticEventCtor.defaultView || SyntheticEventCtor.parentWindow : window;
						if (reactName) {
							if (SyntheticEventCtor = nativeEvent.relatedTarget || nativeEvent.toElement, reactName = targetInst, SyntheticEventCtor = SyntheticEventCtor ? getClosestInstanceFromNode(SyntheticEventCtor) : null, null !== SyntheticEventCtor && (accumulateTargetOnly = getNearestMountedFiber(SyntheticEventCtor), inCapturePhase = SyntheticEventCtor.tag, SyntheticEventCtor !== accumulateTargetOnly || 5 !== inCapturePhase && 27 !== inCapturePhase && 6 !== inCapturePhase)) SyntheticEventCtor = null;
						} else reactName = null, SyntheticEventCtor = targetInst;
						if (reactName !== SyntheticEventCtor) {
							inCapturePhase = SyntheticMouseEvent;
							_instance = "onMouseLeave";
							reactEventName = "onMouseEnter";
							instance = "mouse";
							if ("pointerout" === domEventName || "pointerover" === domEventName) inCapturePhase = SyntheticPointerEvent, _instance = "onPointerLeave", reactEventName = "onPointerEnter", instance = "pointer";
							accumulateTargetOnly = null == reactName ? reactEventType : getNodeFromInstance(reactName);
							lastHostComponent = null == SyntheticEventCtor ? reactEventType : getNodeFromInstance(SyntheticEventCtor);
							reactEventType = new inCapturePhase(_instance, instance + "leave", reactName, nativeEvent, nativeEventTarget);
							reactEventType.target = accumulateTargetOnly;
							reactEventType.relatedTarget = lastHostComponent;
							_instance = null;
							getClosestInstanceFromNode(nativeEventTarget) === targetInst && (inCapturePhase = new inCapturePhase(reactEventName, instance + "enter", SyntheticEventCtor, nativeEvent, nativeEventTarget), inCapturePhase.target = lastHostComponent, inCapturePhase.relatedTarget = accumulateTargetOnly, _instance = inCapturePhase);
							accumulateTargetOnly = _instance;
							inCapturePhase = reactName && SyntheticEventCtor ? getLowestCommonAncestor(reactName, SyntheticEventCtor, getParent) : null;
							null !== reactName && accumulateEnterLeaveListenersForEvent(dispatchQueue, reactEventType, reactName, inCapturePhase, !1);
							null !== SyntheticEventCtor && null !== accumulateTargetOnly && accumulateEnterLeaveListenersForEvent(dispatchQueue, accumulateTargetOnly, SyntheticEventCtor, inCapturePhase, !0);
						}
					}
				}
				a: {
					reactName = targetInst ? getNodeFromInstance(targetInst) : window;
					SyntheticEventCtor = reactName.nodeName && reactName.nodeName.toLowerCase();
					if ("select" === SyntheticEventCtor || "input" === SyntheticEventCtor && "file" === reactName.type) var getTargetInstFunc = getTargetInstForChangeEvent;
					else if (isTextInputElement(reactName)) if (isInputEventSupported) getTargetInstFunc = getTargetInstForInputOrChangeEvent;
					else {
						getTargetInstFunc = getTargetInstForInputEventPolyfill;
						var handleEventFunc = handleEventsForInputEventPolyfill;
					}
					else SyntheticEventCtor = reactName.nodeName, !SyntheticEventCtor || "input" !== SyntheticEventCtor.toLowerCase() || "checkbox" !== reactName.type && "radio" !== reactName.type ? targetInst && isCustomElement(targetInst.elementType) && (getTargetInstFunc = getTargetInstForChangeEvent) : getTargetInstFunc = getTargetInstForClickEvent;
					if (getTargetInstFunc && (getTargetInstFunc = getTargetInstFunc(domEventName, targetInst))) {
						createAndAccumulateChangeEvent(dispatchQueue, getTargetInstFunc, nativeEvent, nativeEventTarget);
						break a;
					}
					handleEventFunc && handleEventFunc(domEventName, reactName, targetInst);
				}
				handleEventFunc = targetInst ? getNodeFromInstance(targetInst) : window;
				switch (domEventName) {
					case "focusin":
						if (isTextInputElement(handleEventFunc) || "true" === handleEventFunc.contentEditable) activeElement = handleEventFunc, activeElementInst = targetInst, lastSelection = null;
						break;
					case "focusout":
						lastSelection = activeElementInst = activeElement = null;
						break;
					case "mousedown":
						mouseDown = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						mouseDown = !1;
						constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
						break;
					case "selectionchange": if (skipSelectionChangeEvent) break;
					case "keydown":
					case "keyup": constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
				}
				var fallbackData;
				if (canUseCompositionEvent) b: {
					switch (domEventName) {
						case "compositionstart":
							var eventType = "onCompositionStart";
							break b;
						case "compositionend":
							eventType = "onCompositionEnd";
							break b;
						case "compositionupdate":
							eventType = "onCompositionUpdate";
							break b;
					}
					eventType = void 0;
				}
				else isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : "keydown" === domEventName && 229 === nativeEvent.keyCode && (eventType = "onCompositionStart");
				eventType && (useFallbackCompositionData && "ko" !== nativeEvent.locale && (isComposing || "onCompositionStart" !== eventType ? "onCompositionEnd" === eventType && isComposing && (fallbackData = getData()) : (root = nativeEventTarget, startText = "value" in root ? root.value : root.textContent, isComposing = !0)), handleEventFunc = accumulateTwoPhaseListeners(targetInst, eventType), 0 < handleEventFunc.length && (eventType = new SyntheticCompositionEvent(eventType, domEventName, null, nativeEvent, nativeEventTarget), dispatchQueue.push({
					event: eventType,
					listeners: handleEventFunc
				}), fallbackData ? eventType.data = fallbackData : (fallbackData = getDataFromCustomEvent(nativeEvent), null !== fallbackData && (eventType.data = fallbackData))));
				if (fallbackData = canUseTextInputEvent ? getNativeBeforeInputChars(domEventName, nativeEvent) : getFallbackBeforeInputChars(domEventName, nativeEvent)) eventType = accumulateTwoPhaseListeners(targetInst, "onBeforeInput"), 0 < eventType.length && (handleEventFunc = new SyntheticCompositionEvent("onBeforeInput", "beforeinput", null, nativeEvent, nativeEventTarget), dispatchQueue.push({
					event: handleEventFunc,
					listeners: eventType
				}), handleEventFunc.data = fallbackData);
				extractEvents$1(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget);
			}
			processDispatchQueue(dispatchQueue, eventSystemFlags);
		});
	}
	function createDispatchListener(instance, listener, currentTarget) {
		return {
			instance,
			listener,
			currentTarget
		};
	}
	function accumulateTwoPhaseListeners(targetFiber, reactName) {
		for (var captureName = reactName + "Capture", listeners = []; null !== targetFiber;) {
			var _instance2 = targetFiber, stateNode = _instance2.stateNode;
			_instance2 = _instance2.tag;
			5 !== _instance2 && 26 !== _instance2 && 27 !== _instance2 || null === stateNode || (_instance2 = getListener(targetFiber, captureName), null != _instance2 && listeners.unshift(createDispatchListener(targetFiber, _instance2, stateNode)), _instance2 = getListener(targetFiber, reactName), null != _instance2 && listeners.push(createDispatchListener(targetFiber, _instance2, stateNode)));
			if (3 === targetFiber.tag) return listeners;
			targetFiber = targetFiber.return;
		}
		return [];
	}
	function getParent(inst) {
		if (null === inst) return null;
		do
			inst = inst.return;
		while (inst && 5 !== inst.tag && 27 !== inst.tag);
		return inst ? inst : null;
	}
	function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target, common, inCapturePhase) {
		for (var registrationName = event._reactName, listeners = []; null !== target && target !== common;) {
			var _instance3 = target, alternate = _instance3.alternate, stateNode = _instance3.stateNode;
			_instance3 = _instance3.tag;
			if (null !== alternate && alternate === common) break;
			5 !== _instance3 && 26 !== _instance3 && 27 !== _instance3 || null === stateNode || (alternate = stateNode, inCapturePhase ? (stateNode = getListener(target, registrationName), null != stateNode && listeners.unshift(createDispatchListener(target, stateNode, alternate))) : inCapturePhase || (stateNode = getListener(target, registrationName), null != stateNode && listeners.push(createDispatchListener(target, stateNode, alternate))));
			target = target.return;
		}
		0 !== listeners.length && dispatchQueue.push({
			event,
			listeners
		});
	}
	var NORMALIZE_NEWLINES_REGEX = /\r\n?/g, NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
	function normalizeMarkupForTextOrAttribute(markup) {
		return ("string" === typeof markup ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, "\n").replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
	}
	function checkForUnmatchedText(serverText, clientText) {
		clientText = normalizeMarkupForTextOrAttribute(clientText);
		return normalizeMarkupForTextOrAttribute(serverText) === clientText ? !0 : !1;
	}
	function setProp(domElement, tag, key, value, props, prevValue) {
		switch (key) {
			case "children":
				if ("string" === typeof value) "body" === tag || "textarea" === tag && "" === value || setTextContent(domElement, value);
				else if ("number" === typeof value || "bigint" === typeof value) "body" !== tag && setTextContent(domElement, "" + value);
				else return;
				break;
			case "className":
				setValueForKnownAttribute(domElement, "class", value);
				break;
			case "tabIndex":
				setValueForKnownAttribute(domElement, "tabindex", value);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				setValueForKnownAttribute(domElement, key, value);
				break;
			case "style":
				setValueForStyles(domElement, value, prevValue);
				return;
			case "data": if ("object" !== tag) {
				setValueForKnownAttribute(domElement, "data", value);
				break;
			}
			case "src":
			case "href":
				if ("" === value && ("a" !== tag || "href" !== key)) {
					domElement.removeAttribute(key);
					break;
				}
				if (null == value || "function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) {
					domElement.removeAttribute(key);
					break;
				}
				value = sanitizeURL(value);
				domElement.setAttribute(key, value);
				break;
			case "action":
			case "formAction":
				if ("function" === typeof value) {
					domElement.setAttribute(key, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else "function" === typeof prevValue && ("formAction" === key ? ("input" !== tag && setProp(domElement, tag, "name", props.name, props, null), setProp(domElement, tag, "formEncType", props.formEncType, props, null), setProp(domElement, tag, "formMethod", props.formMethod, props, null), setProp(domElement, tag, "formTarget", props.formTarget, props, null)) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
				if (null == value || "symbol" === typeof value || "boolean" === typeof value) {
					domElement.removeAttribute(key);
					break;
				}
				value = sanitizeURL(value);
				domElement.setAttribute(key, value);
				break;
			case "onClick":
				null != value && (domElement.onclick = noop$1);
				return;
			case "onScroll":
				null != value && listenToNonDelegatedEvent("scroll", domElement);
				return;
			case "onScrollEnd":
				null != value && listenToNonDelegatedEvent("scrollend", domElement);
				return;
			case "dangerouslySetInnerHTML":
				if (null != value) {
					if ("object" !== typeof value || !("__html" in value)) throw Error(formatProdErrorMessage(61));
					key = value.__html;
					if (null != key) {
						if (null != props.children) throw Error(formatProdErrorMessage(60));
						(null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
					}
				}
				break;
			case "multiple":
				domElement.multiple = value && "function" !== typeof value && "symbol" !== typeof value;
				break;
			case "muted":
				domElement.muted = value && "function" !== typeof value && "symbol" !== typeof value;
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (null == value || "function" === typeof value || "boolean" === typeof value || "symbol" === typeof value) {
					domElement.removeAttribute("xlink:href");
					break;
				}
				key = sanitizeURL(value);
				domElement.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", key);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
				break;
			case "capture":
			case "download":
				!0 === value ? domElement.setAttribute(key, "") : !1 !== value && null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				null != value && "function" !== typeof value && "symbol" !== typeof value && !isNaN(value) && 1 <= value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "rowSpan":
			case "start":
				null == value || "function" === typeof value || "symbol" === typeof value || isNaN(value) ? domElement.removeAttribute(key) : domElement.setAttribute(key, value);
				break;
			case "popover":
				listenToNonDelegatedEvent("beforetoggle", domElement);
				listenToNonDelegatedEvent("toggle", domElement);
				setValueForAttribute(domElement, "popover", value);
				break;
			case "xlinkActuate":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:actuate", value);
				break;
			case "xlinkArcrole":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:arcrole", value);
				break;
			case "xlinkRole":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:role", value);
				break;
			case "xlinkShow":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:show", value);
				break;
			case "xlinkTitle":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:title", value);
				break;
			case "xlinkType":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:type", value);
				break;
			case "xmlBase":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:base", value);
				break;
			case "xmlLang":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:lang", value);
				break;
			case "xmlSpace":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:space", value);
				break;
			case "is":
				setValueForAttribute(domElement, "is", value);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < key.length) || "o" !== key[0] && "O" !== key[0] || "n" !== key[1] && "N" !== key[1]) key = aliases.get(key) || key, setValueForAttribute(domElement, key, value);
			else return;
		}
		viewTransitionMutationContext = !0;
	}
	function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
		switch (key) {
			case "style":
				setValueForStyles(domElement, value, prevValue);
				return;
			case "dangerouslySetInnerHTML":
				if (null != value) {
					if ("object" !== typeof value || !("__html" in value)) throw Error(formatProdErrorMessage(61));
					key = value.__html;
					if (null != key) {
						if (null != props.children) throw Error(formatProdErrorMessage(60));
						(null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
					}
				}
				break;
			case "children":
				if ("string" === typeof value) setTextContent(domElement, value);
				else if ("number" === typeof value || "bigint" === typeof value) setTextContent(domElement, "" + value);
				else return;
				break;
			case "onScroll":
				null != value && listenToNonDelegatedEvent("scroll", domElement);
				return;
			case "onScrollEnd":
				null != value && listenToNonDelegatedEvent("scrollend", domElement);
				return;
			case "onClick":
				null != value && (domElement.onclick = noop$1);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!registrationNameDependencies.hasOwnProperty(key)) a: {
					if ("o" === key[0] && "n" === key[1] && (props = key.endsWith("Capture"), prevValue = key.slice(2, props ? key.length - 7 : void 0), tag = domElement[internalPropsKey] || null, tag = null != tag ? tag[key] : null, "function" === typeof tag && domElement.removeEventListener(prevValue, tag, props), "function" === typeof value)) {
						"function" !== typeof tag && null !== tag && (key in domElement ? domElement[key] = null : domElement.hasAttribute(key) && domElement.removeAttribute(key));
						domElement.addEventListener(prevValue, value, props);
						break a;
					}
					viewTransitionMutationContext = !0;
					key in domElement ? domElement[key] = value : !0 === value ? domElement.setAttribute(key, "") : setValueForAttribute(domElement, key, value);
				}
				return;
		}
		viewTransitionMutationContext = !0;
	}
	function setInitialProperties(domElement, tag, props) {
		switch (tag) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				listenToNonDelegatedEvent("error", domElement);
				listenToNonDelegatedEvent("load", domElement);
				var hasSrc = !1, hasSrcSet = !1, propKey;
				for (propKey in props) if (props.hasOwnProperty(propKey)) {
					var propValue = props[propKey];
					if (null != propValue) switch (propKey) {
						case "src":
							hasSrc = !0;
							break;
						case "srcSet":
							hasSrcSet = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(137, tag));
						default: setProp(domElement, tag, propKey, propValue, props, null);
					}
				}
				hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null);
				hasSrc && setProp(domElement, tag, "src", props.src, props, null);
				return;
			case "input":
				listenToNonDelegatedEvent("invalid", domElement);
				var defaultValue = propKey = propValue = hasSrcSet = null, checked = null, defaultChecked = null;
				for (hasSrc in props) if (props.hasOwnProperty(hasSrc)) {
					var propValue$204 = props[hasSrc];
					if (null != propValue$204) switch (hasSrc) {
						case "name":
							hasSrcSet = propValue$204;
							break;
						case "type":
							propValue = propValue$204;
							break;
						case "checked":
							checked = propValue$204;
							break;
						case "defaultChecked":
							defaultChecked = propValue$204;
							break;
						case "value":
							propKey = propValue$204;
							break;
						case "defaultValue":
							defaultValue = propValue$204;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (null != propValue$204) throw Error(formatProdErrorMessage(137, tag));
							break;
						default: setProp(domElement, tag, hasSrc, propValue$204, props, null);
					}
				}
				initInput(domElement, propKey, defaultValue, checked, defaultChecked, propValue, hasSrcSet, !1);
				return;
			case "select":
				listenToNonDelegatedEvent("invalid", domElement);
				hasSrc = propValue = propKey = null;
				for (hasSrcSet in props) if (props.hasOwnProperty(hasSrcSet) && (defaultValue = props[hasSrcSet], null != defaultValue)) switch (hasSrcSet) {
					case "value":
						propKey = defaultValue;
						break;
					case "defaultValue":
						propValue = defaultValue;
						break;
					case "multiple": hasSrc = defaultValue;
					default: setProp(domElement, tag, hasSrcSet, defaultValue, props, null);
				}
				tag = propKey;
				props = propValue;
				domElement.multiple = !!hasSrc;
				null != tag ? updateOptions(domElement, !!hasSrc, tag, !1) : null != props && updateOptions(domElement, !!hasSrc, props, !0);
				return;
			case "textarea":
				listenToNonDelegatedEvent("invalid", domElement);
				propKey = hasSrcSet = hasSrc = null;
				for (propValue in props) if (props.hasOwnProperty(propValue) && (defaultValue = props[propValue], null != defaultValue)) switch (propValue) {
					case "value":
						hasSrc = defaultValue;
						break;
					case "defaultValue":
						hasSrcSet = defaultValue;
						break;
					case "children":
						propKey = defaultValue;
						break;
					case "dangerouslySetInnerHTML":
						if (null != defaultValue) throw Error(formatProdErrorMessage(91));
						break;
					default: setProp(domElement, tag, propValue, defaultValue, props, null);
				}
				initTextarea(domElement, hasSrc, hasSrcSet, propKey);
				return;
			case "option":
				for (checked in props) if (props.hasOwnProperty(checked) && (hasSrc = props[checked], null != hasSrc)) switch (checked) {
					case "selected":
						domElement.selected = hasSrc && "function" !== typeof hasSrc && "symbol" !== typeof hasSrc;
						break;
					default: setProp(domElement, tag, checked, hasSrc, props, null);
				}
				return;
			case "dialog":
				listenToNonDelegatedEvent("beforetoggle", domElement);
				listenToNonDelegatedEvent("toggle", domElement);
				listenToNonDelegatedEvent("cancel", domElement);
				listenToNonDelegatedEvent("close", domElement);
				break;
			case "iframe":
			case "object":
				listenToNonDelegatedEvent("load", domElement);
				break;
			case "video":
			case "audio":
				for (hasSrc = 0; hasSrc < mediaEventTypes.length; hasSrc++) listenToNonDelegatedEvent(mediaEventTypes[hasSrc], domElement);
				break;
			case "image":
				listenToNonDelegatedEvent("error", domElement);
				listenToNonDelegatedEvent("load", domElement);
				break;
			case "details":
				listenToNonDelegatedEvent("toggle", domElement);
				break;
			case "embed":
			case "source":
			case "link": listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (defaultChecked in props) if (props.hasOwnProperty(defaultChecked) && (hasSrc = props[defaultChecked], null != hasSrc)) switch (defaultChecked) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(137, tag));
					default: setProp(domElement, tag, defaultChecked, hasSrc, props, null);
				}
				return;
			default: if (isCustomElement(tag)) {
				for (propValue$204 in props) props.hasOwnProperty(propValue$204) && (hasSrc = props[propValue$204], void 0 !== hasSrc && setPropOnCustomElement(domElement, tag, propValue$204, hasSrc, props, void 0));
				return;
			}
		}
		for (defaultValue in props) props.hasOwnProperty(defaultValue) && (hasSrc = props[defaultValue], null != hasSrc && setProp(domElement, tag, defaultValue, hasSrc, props, null));
	}
	var emptyProps = {};
	function updateProperties(domElement, tag, lastProps, nextProps) {
		switch (tag) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
				for (propKey in lastProps) {
					var lastProp = lastProps[propKey];
					if (lastProps.hasOwnProperty(propKey) && null != lastProp) switch (propKey) {
						case "checked": break;
						case "value": break;
						case "defaultValue": lastDefaultValue = lastProp;
						default: nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
					}
				}
				for (var propKey$221 in nextProps) {
					var propKey = nextProps[propKey$221];
					lastProp = lastProps[propKey$221];
					if (nextProps.hasOwnProperty(propKey$221) && (null != propKey || null != lastProp)) switch (propKey$221) {
						case "type":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							type = propKey;
							break;
						case "name":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							name = propKey;
							break;
						case "checked":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							checked = propKey;
							break;
						case "defaultChecked":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							defaultChecked = propKey;
							break;
						case "value":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							value = propKey;
							break;
						case "defaultValue":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							defaultValue = propKey;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (null != propKey) throw Error(formatProdErrorMessage(137, tag));
							break;
						default: propKey !== lastProp && setProp(domElement, tag, propKey$221, propKey, nextProps, lastProp);
					}
				}
				updateInput(domElement, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name);
				return;
			case "select":
				propKey = value = defaultValue = propKey$221 = null;
				for (type in lastProps) if (lastDefaultValue = lastProps[type], lastProps.hasOwnProperty(type) && null != lastDefaultValue) switch (type) {
					case "value": break;
					case "multiple": propKey = lastDefaultValue;
					default: nextProps.hasOwnProperty(type) || setProp(domElement, tag, type, null, nextProps, lastDefaultValue);
				}
				for (name in nextProps) if (type = nextProps[name], lastDefaultValue = lastProps[name], nextProps.hasOwnProperty(name) && (null != type || null != lastDefaultValue)) switch (name) {
					case "value":
						type !== lastDefaultValue && (viewTransitionMutationContext = !0);
						propKey$221 = type;
						break;
					case "defaultValue":
						type !== lastDefaultValue && (viewTransitionMutationContext = !0);
						defaultValue = type;
						break;
					case "multiple": type !== lastDefaultValue && (viewTransitionMutationContext = !0), value = type;
					default: type !== lastDefaultValue && setProp(domElement, tag, name, type, nextProps, lastDefaultValue);
				}
				tag = defaultValue;
				lastProps = value;
				nextProps = propKey;
				null != propKey$221 ? updateOptions(domElement, !!lastProps, propKey$221, !1) : !!nextProps !== !!lastProps && (null != tag ? updateOptions(domElement, !!lastProps, tag, !0) : updateOptions(domElement, !!lastProps, lastProps ? [] : "", !1));
				return;
			case "textarea":
				propKey = propKey$221 = null;
				for (defaultValue in lastProps) if (name = lastProps[defaultValue], lastProps.hasOwnProperty(defaultValue) && null != name && !nextProps.hasOwnProperty(defaultValue)) switch (defaultValue) {
					case "value": break;
					case "children": break;
					default: setProp(domElement, tag, defaultValue, null, nextProps, name);
				}
				for (value in nextProps) if (name = nextProps[value], type = lastProps[value], nextProps.hasOwnProperty(value) && (null != name || null != type)) switch (value) {
					case "value":
						name !== type && (viewTransitionMutationContext = !0);
						propKey$221 = name;
						break;
					case "defaultValue":
						name !== type && (viewTransitionMutationContext = !0);
						propKey = name;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (null != name) throw Error(formatProdErrorMessage(91));
						break;
					default: name !== type && setProp(domElement, tag, value, name, nextProps, type);
				}
				updateTextarea(domElement, propKey$221, propKey);
				return;
			case "option":
				for (var propKey$237 in lastProps) if (propKey$221 = lastProps[propKey$237], lastProps.hasOwnProperty(propKey$237) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$237)) switch (propKey$237) {
					case "selected":
						domElement.selected = !1;
						break;
					default: setProp(domElement, tag, propKey$237, null, nextProps, propKey$221);
				}
				for (lastDefaultValue in nextProps) if (propKey$221 = nextProps[lastDefaultValue], propKey = lastProps[lastDefaultValue], nextProps.hasOwnProperty(lastDefaultValue) && propKey$221 !== propKey && (null != propKey$221 || null != propKey)) switch (lastDefaultValue) {
					case "selected":
						propKey$221 !== propKey && (viewTransitionMutationContext = !0);
						domElement.selected = propKey$221 && "function" !== typeof propKey$221 && "symbol" !== typeof propKey$221;
						break;
					default: setProp(domElement, tag, lastDefaultValue, propKey$221, nextProps, propKey);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var propKey$242 in lastProps) propKey$221 = lastProps[propKey$242], lastProps.hasOwnProperty(propKey$242) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$242) && setProp(domElement, tag, propKey$242, null, nextProps, propKey$221);
				for (checked in nextProps) if (propKey$221 = nextProps[checked], propKey = lastProps[checked], nextProps.hasOwnProperty(checked) && propKey$221 !== propKey && (null != propKey$221 || null != propKey)) switch (checked) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (null != propKey$221) throw Error(formatProdErrorMessage(137, tag));
						break;
					default: setProp(domElement, tag, checked, propKey$221, nextProps, propKey);
				}
				return;
			default: if (isCustomElement(tag)) {
				for (var propKey$247 in lastProps) propKey$221 = lastProps[propKey$247], lastProps.hasOwnProperty(propKey$247) && void 0 !== propKey$221 && !nextProps.hasOwnProperty(propKey$247) && setPropOnCustomElement(domElement, tag, propKey$247, void 0, nextProps, propKey$221);
				for (defaultChecked in nextProps) propKey$221 = nextProps[defaultChecked], propKey = lastProps[defaultChecked], !nextProps.hasOwnProperty(defaultChecked) || propKey$221 === propKey || void 0 === propKey$221 && void 0 === propKey || setPropOnCustomElement(domElement, tag, defaultChecked, propKey$221, nextProps, propKey);
				return;
			}
		}
		for (var propKey$252 in lastProps) propKey$221 = lastProps[propKey$252], lastProps.hasOwnProperty(propKey$252) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$252) && setProp(domElement, tag, propKey$252, null, nextProps, propKey$221);
		for (lastProp in nextProps) propKey$221 = nextProps[lastProp], propKey = lastProps[lastProp], !nextProps.hasOwnProperty(lastProp) || propKey$221 === propKey || null == propKey$221 && null == propKey || setProp(domElement, tag, lastProp, propKey$221, nextProps, propKey);
	}
	function isLikelyStaticResource(initiatorType) {
		switch (initiatorType) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function estimateBandwidth() {
		if ("function" === typeof performance.getEntriesByType) {
			for (var count = 0, bits = 0, resourceEntries = performance.getEntriesByType("resource"), i = 0; i < resourceEntries.length; i++) {
				var entry = resourceEntries[i], transferSize = entry.transferSize, initiatorType = entry.initiatorType, duration = entry.duration;
				if (transferSize && duration && isLikelyStaticResource(initiatorType)) {
					initiatorType = 0;
					duration = entry.responseEnd;
					for (i += 1; i < resourceEntries.length; i++) {
						var overlapEntry = resourceEntries[i], overlapStartTime = overlapEntry.startTime;
						if (overlapStartTime > duration) break;
						var overlapTransferSize = overlapEntry.transferSize, overlapInitiatorType = overlapEntry.initiatorType;
						overlapTransferSize && isLikelyStaticResource(overlapInitiatorType) && (overlapEntry = overlapEntry.responseEnd, initiatorType += overlapTransferSize * (overlapEntry < duration ? 1 : (duration - overlapStartTime) / (overlapEntry - overlapStartTime)));
					}
					--i;
					bits += 8 * (transferSize + initiatorType) / (entry.duration / 1e3);
					count++;
					if (10 < count) break;
				}
			}
			if (0 < count) return bits / count / 1e6;
		}
		return navigator.connection && (count = navigator.connection.downlink, "number" === typeof count) ? count : 5;
	}
	var eventsEnabled = null, selectionInformation = null;
	function getOwnerDocumentFromRootContainer(rootContainerElement) {
		return 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
	}
	function getOwnHostContext(namespaceURI) {
		switch (namespaceURI) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function getChildHostContextProd(parentNamespace, type) {
		if (0 === parentNamespace) switch (type) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return 1 === parentNamespace && "foreignObject" === type ? 0 : parentNamespace;
	}
	function createHoistableInstance(type, props, rootContainerInstance, internalInstanceHandle) {
		rootContainerInstance = getOwnerDocumentFromRootContainer(rootContainerInstance).createElement(type);
		rootContainerInstance[internalInstanceKey] = internalInstanceHandle;
		rootContainerInstance[internalPropsKey] = props;
		setInitialProperties(rootContainerInstance, type, props);
		markNodeAsHoistable(rootContainerInstance);
		return rootContainerInstance;
	}
	function shouldSetTextContent(type, props) {
		return "textarea" === type || "noscript" === type || "string" === typeof props.children || "number" === typeof props.children || "bigint" === typeof props.children || "object" === typeof props.dangerouslySetInnerHTML && null !== props.dangerouslySetInnerHTML && null != props.dangerouslySetInnerHTML.__html;
	}
	var currentPopstateTransitionEvent = null;
	function shouldAttemptEagerTransition() {
		var event = window.event;
		if (event && "popstate" === event.type) {
			if (event === currentPopstateTransitionEvent) return !1;
			currentPopstateTransitionEvent = event;
			return !0;
		}
		currentPopstateTransitionEvent = null;
		return !1;
	}
	var scheduleTimeout = "function" === typeof setTimeout ? setTimeout : void 0, cancelTimeout = "function" === typeof clearTimeout ? clearTimeout : void 0, localPromise = "function" === typeof Promise ? Promise : void 0, localRequestAnimationFrame = "function" === typeof requestAnimationFrame ? requestAnimationFrame : scheduleTimeout, scheduleMicrotask = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof localPromise ? function(callback) {
		return localPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
	} : scheduleTimeout;
	function handleErrorInNextTick(error) {
		setTimeout(function() {
			throw error;
		});
	}
	function isSingletonScope(type) {
		return "head" === type;
	}
	function clearHydrationBoundary(parentInstance, hydrationInstance) {
		var node = hydrationInstance, depth = 0;
		do {
			var nextNode = node.nextSibling;
			parentInstance.removeChild(node);
			if (nextNode && 8 === nextNode.nodeType) if (node = nextNode.data, "/$" === node || "/&" === node) {
				if (0 === depth) {
					parentInstance.removeChild(nextNode);
					retryIfBlockedOn(hydrationInstance);
					return;
				}
				depth--;
			} else if ("$" === node || "$?" === node || "$~" === node || "$!" === node || "&" === node) depth++;
			else if ("html" === node) clearSingletonPreambleContribution(parentInstance.ownerDocument.documentElement);
			else if ("head" === node) {
				node = parentInstance.ownerDocument.head;
				clearSingletonPreambleContribution(node);
				for (var node$jscomp$0 = node.firstChild; node$jscomp$0;) {
					var nextNode$jscomp$0 = node$jscomp$0.nextSibling, nodeName = node$jscomp$0.nodeName;
					node$jscomp$0[internalHoistableMarker] || "SCRIPT" === nodeName || "STYLE" === nodeName || "LINK" === nodeName && "stylesheet" === node$jscomp$0.rel.toLowerCase() || node.removeChild(node$jscomp$0);
					node$jscomp$0 = nextNode$jscomp$0;
				}
			} else "body" === node && clearSingletonPreambleContribution(parentInstance.ownerDocument.body);
			node = nextNode;
		} while (node);
		retryIfBlockedOn(hydrationInstance);
	}
	function hideOrUnhideDehydratedBoundary(suspenseInstance, isHidden) {
		var node = suspenseInstance;
		suspenseInstance = 0;
		do {
			var nextNode = node.nextSibling;
			1 === node.nodeType ? isHidden ? (node._stashedDisplay = node.style.display, node.style.display = "none") : (node.style.display = node._stashedDisplay || "", "" === node.getAttribute("style") && node.removeAttribute("style")) : 3 === node.nodeType && (isHidden ? (node._stashedText = node.nodeValue, node.nodeValue = "") : node.nodeValue = node._stashedText || "");
			if (nextNode && 8 === nextNode.nodeType) if (node = nextNode.data, "/$" === node) if (0 === suspenseInstance) break;
			else suspenseInstance--;
			else "$" !== node && "$?" !== node && "$~" !== node && "$!" !== node || suspenseInstance++;
			node = nextNode;
		} while (node);
	}
	function applyViewTransitionName(instance, name, className) {
		name = CSS.escape(name) !== name ? "r-" + btoa(name).replace(/=/g, "") : name;
		instance.style.viewTransitionName = name;
		null != className && (instance.style.viewTransitionClass = className);
		className = getComputedStyle(instance);
		if ("inline" === className.display) {
			name = instance.getClientRects();
			if (1 === name.length) var JSCompiler_inline_result = 1;
			else for (var i = JSCompiler_inline_result = 0; i < name.length; i++) {
				var rect = name[i];
				0 < rect.width && 0 < rect.height && JSCompiler_inline_result++;
			}
			1 === JSCompiler_inline_result && (instance = instance.style, instance.display = 1 === name.length ? "inline-block" : "block", instance.marginTop = "-" + className.paddingTop, instance.marginBottom = "-" + className.paddingBottom);
		}
	}
	function restoreViewTransitionName(instance, props) {
		instance = instance.style;
		props = props.style;
		var viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionName") ? props.viewTransitionName : props.hasOwnProperty("view-transition-name") ? props["view-transition-name"] : null : null;
		instance.viewTransitionName = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
		viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionClass") ? props.viewTransitionClass : props.hasOwnProperty("view-transition-class") ? props["view-transition-class"] : null : null;
		instance.viewTransitionClass = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
		"inline-block" === instance.display && (null == props ? instance.display = instance.margin = "" : (viewTransitionName = props.display, instance.display = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, viewTransitionName = props.margin, null != viewTransitionName ? instance.margin = viewTransitionName : (viewTransitionName = props.hasOwnProperty("marginTop") ? props.marginTop : props["margin-top"], instance.marginTop = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, props = props.hasOwnProperty("marginBottom") ? props.marginBottom : props["margin-bottom"], instance.marginBottom = null == props || "boolean" === typeof props ? "" : props)));
	}
	function createMeasurement(rect, computedStyle, element) {
		element = element.ownerDocument.defaultView;
		return {
			rect,
			abs: "absolute" === computedStyle.position || "fixed" === computedStyle.position,
			clip: "none" !== computedStyle.clipPath || "visible" !== computedStyle.overflow || "none" !== computedStyle.filter || "none" !== computedStyle.mask || "none" !== computedStyle.mask || "0px" !== computedStyle.borderRadius,
			view: 0 <= rect.bottom && 0 <= rect.right && rect.top <= element.innerHeight && rect.left <= element.innerWidth
		};
	}
	function measureInstance(instance) {
		return createMeasurement(instance.getBoundingClientRect(), getComputedStyle(instance), instance);
	}
	function measureClonedInstance(instance) {
		var measuredRect = instance.getBoundingClientRect();
		measuredRect = new DOMRect(measuredRect.x + 2e4, measuredRect.y + 2e4, measuredRect.width, measuredRect.height);
		var computedStyle = getComputedStyle(instance);
		return createMeasurement(measuredRect, computedStyle, instance);
	}
	function forceLayout(ownerDocument) {
		return ownerDocument.documentElement.clientHeight;
	}
	function waitForImageToLoad(resolve) {
		this.addEventListener("load", resolve);
		this.addEventListener("error", resolve);
	}
	function startViewTransition(suspendedState, rootContainer, transitionTypes, mutationCallback, layoutCallback, afterMutationCallback, spawnedWorkCallback, passiveCallback, errorCallback) {
		var ownerDocument = 9 === rootContainer.nodeType ? rootContainer : rootContainer.ownerDocument;
		try {
			var transition = ownerDocument.startViewTransition({
				update: function() {
					var ownerWindow = ownerDocument.defaultView, pendingNavigation = ownerWindow.navigation && ownerWindow.navigation.transition, previousFontLoadingStatus = ownerDocument.fonts.status;
					mutationCallback();
					var blockingPromises = [];
					"loaded" === previousFontLoadingStatus && (forceLayout(ownerDocument), "loading" === ownerDocument.fonts.status && blockingPromises.push(ownerDocument.fonts.ready));
					previousFontLoadingStatus = blockingPromises.length;
					if (null !== suspendedState) for (var suspenseyImages = suspendedState.suspenseyImages, imgBytes = 0, i = 0; i < suspenseyImages.length; i++) {
						var suspenseyImage = suspenseyImages[i];
						if (!suspenseyImage.complete) {
							var rect = suspenseyImage.getBoundingClientRect();
							if (0 < rect.bottom && 0 < rect.right && rect.top < ownerWindow.innerHeight && rect.left < ownerWindow.innerWidth) {
								imgBytes += estimateImageBytes(suspenseyImage);
								if (imgBytes > estimatedBytesWithinLimit) {
									blockingPromises.length = previousFontLoadingStatus;
									break;
								}
								suspenseyImage = new Promise(waitForImageToLoad.bind(suspenseyImage));
								blockingPromises.push(suspenseyImage);
							}
						}
					}
					if (0 < blockingPromises.length) return ownerWindow = Promise.race([Promise.all(blockingPromises), new Promise(function(resolve) {
						return setTimeout(resolve, 500);
					})]).then(layoutCallback, layoutCallback), (pendingNavigation ? Promise.allSettled([pendingNavigation.finished, ownerWindow]) : ownerWindow).then(afterMutationCallback, afterMutationCallback);
					layoutCallback();
					if (pendingNavigation) return pendingNavigation.finished.then(afterMutationCallback, afterMutationCallback);
					afterMutationCallback();
				},
				types: transitionTypes
			});
			ownerDocument.__reactViewTransition = transition;
			var viewTransitionAnimations = [];
			transition.ready.then(function() {
				for (var animations = ownerDocument.documentElement.getAnimations({ subtree: !0 }), i = 0; i < animations.length; i++) {
					var animation = animations[i], effect = animation.effect, pseudoElement = effect.pseudoElement;
					if (null != pseudoElement && pseudoElement.startsWith("::view-transition")) {
						viewTransitionAnimations.push(animation);
						animation = effect.getKeyframes();
						for (var height = pseudoElement = void 0, unchangedDimensions = !0, j = 0; j < animation.length; j++) {
							var keyframe = animation[j], w = keyframe.width;
							if (void 0 === pseudoElement) pseudoElement = w;
							else if (pseudoElement !== w) {
								unchangedDimensions = !1;
								break;
							}
							w = keyframe.height;
							if (void 0 === height) height = w;
							else if (height !== w) {
								unchangedDimensions = !1;
								break;
							}
							delete keyframe.width;
							delete keyframe.height;
							"none" === keyframe.transform && delete keyframe.transform;
						}
						unchangedDimensions && void 0 !== pseudoElement && void 0 !== height && (effect.setKeyframes(animation), unchangedDimensions = getComputedStyle(effect.target, effect.pseudoElement), unchangedDimensions.width !== pseudoElement || unchangedDimensions.height !== height) && (unchangedDimensions = animation[0], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, unchangedDimensions = animation[animation.length - 1], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, effect.setKeyframes(animation));
					}
				}
				spawnedWorkCallback();
			}, function(error) {
				ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
				try {
					if ("object" === typeof error && null !== error) switch (error.name) {
						case "InvalidStateError": if ("View transition was skipped because document visibility state is hidden." === error.message || "Skipping view transition because document visibility state has become hidden." === error.message || "Skipping view transition because viewport size changed." === error.message || "Transition was aborted because of invalid state" === error.message) error = null;
					}
					null !== error && errorCallback(error);
				} finally {
					mutationCallback(), layoutCallback(), spawnedWorkCallback();
				}
			});
			transition.finished.finally(function() {
				for (var i = 0; i < viewTransitionAnimations.length; i++) viewTransitionAnimations[i].cancel();
				ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
				passiveCallback();
			});
			return transition;
		} catch (x) {
			return mutationCallback(), layoutCallback(), spawnedWorkCallback(), null;
		}
	}
	function ViewTransitionPseudoElement(pseudo, name) {
		this._scope = document.documentElement;
		this._selector = "::view-transition-" + pseudo + "(" + name + ")";
	}
	ViewTransitionPseudoElement.prototype.animate = function(keyframes, options) {
		options = "number" === typeof options ? { duration: options } : assign({}, options);
		options.pseudoElement = this._selector;
		return this._scope.animate(keyframes, options);
	};
	ViewTransitionPseudoElement.prototype.getAnimations = function() {
		for (var scope = this._scope, selector = this._selector, animations = scope.getAnimations({ subtree: !0 }), result = [], i = 0; i < animations.length; i++) {
			var effect = animations[i].effect;
			null !== effect && effect.target === scope && effect.pseudoElement === selector && result.push(animations[i]);
		}
		return result;
	};
	ViewTransitionPseudoElement.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function createViewTransitionInstance(name) {
		return {
			name,
			group: new ViewTransitionPseudoElement("group", name),
			imagePair: new ViewTransitionPseudoElement("image-pair", name),
			old: new ViewTransitionPseudoElement("old", name),
			new: new ViewTransitionPseudoElement("new", name)
		};
	}
	function FragmentInstance(fragmentFiber) {
		this._fragmentFiber = fragmentFiber;
		this._observers = this._eventListeners = null;
	}
	FragmentInstance.prototype.addEventListener = function(type, listener, optionsOrUseCapture) {
		var signal = null, cleanup = null;
		if (null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && (signal = optionsOrUseCapture.signal || null, null !== signal && signal.aborted)) return;
		null === this._eventListeners && (this._eventListeners = []);
		var listeners = this._eventListeners;
		if (-1 === indexOfEventListener(listeners, type, listener, optionsOrUseCapture)) {
			var fragmentInstance = this, attachedListener = listener;
			null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && !0 === optionsOrUseCapture.once && (attachedListener = function(event) {
				fragmentInstance.removeEventListener(type, listener, optionsOrUseCapture);
				"function" === typeof listener ? listener.call(this, event) : listener.handleEvent(event);
			});
			null !== signal && (cleanup = fragmentInstance.removeEventListener.bind(fragmentInstance, type, listener, optionsOrUseCapture), signal.addEventListener("abort", cleanup, { once: !0 }), cleanup = signal.removeEventListener.bind(signal, "abort", cleanup));
			signal = getAttachOptions(optionsOrUseCapture);
			listeners.push({
				type,
				listener,
				optionsOrUseCapture,
				attachedListener,
				cleanup
			});
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, addEventListenerToChild, type, attachedListener, signal);
		}
		this._eventListeners = listeners;
	};
	function addEventListenerToChild(child, type, listener, optionsOrUseCapture) {
		getInstanceFromHostFiber(child).addEventListener(type, listener, optionsOrUseCapture);
		return !1;
	}
	FragmentInstance.prototype.removeEventListener = function(type, listener, optionsOrUseCapture) {
		var listeners = this._eventListeners;
		if (null !== listeners && (listener = indexOfEventListener(listeners, type, listener, optionsOrUseCapture), -1 !== listener)) {
			var _listeners$index = listeners[listener];
			optionsOrUseCapture = _listeners$index.attachedListener;
			var cleanup = _listeners$index.cleanup;
			_listeners$index = getAttachOptions(_listeners$index.optionsOrUseCapture);
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, removeEventListenerFromChild, type, optionsOrUseCapture, _listeners$index);
			listeners.splice(listener, 1);
			null !== cleanup && cleanup();
		}
	};
	function removeEventListenerFromChild(child, type, listener, optionsOrUseCapture) {
		getInstanceFromHostFiber(child).removeEventListener(type, listener, optionsOrUseCapture);
		return !1;
	}
	function getAttachOptions(opts) {
		return null != opts && "boolean" !== typeof opts && (!0 === opts.once || opts.signal instanceof AbortSignal) ? {
			capture: opts.capture,
			passive: opts.passive
		} : opts;
	}
	function normalizeListenerOptions(opts) {
		return null == opts ? "c=0" : "boolean" === typeof opts ? "c=" + (opts ? "1" : "0") : "c=" + (opts.capture ? "1" : "0");
	}
	function indexOfEventListener(eventListeners, type, listener, optionsOrUseCapture) {
		if (0 === eventListeners.length) return -1;
		optionsOrUseCapture = normalizeListenerOptions(optionsOrUseCapture);
		for (var i = 0; i < eventListeners.length; i++) {
			var item = eventListeners[i];
			if (item.type === type && item.listener === listener && normalizeListenerOptions(item.optionsOrUseCapture) === optionsOrUseCapture) return i;
		}
		return -1;
	}
	FragmentInstance.prototype.dispatchEvent = function(event) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		if (null === parentHostFiber) return !0;
		parentHostFiber = getInstanceFromHostFiber(parentHostFiber);
		var eventListeners = this._eventListeners;
		if (null !== eventListeners && 0 < eventListeners.length || !event.bubbles) {
			var temp = 9 === parentHostFiber.nodeType ? parentHostFiber.createComment("") : document.createTextNode("");
			if (eventListeners) for (var i = 0; i < eventListeners.length; i++) {
				var _eventListeners$i = eventListeners[i];
				temp.addEventListener(_eventListeners$i.type, _eventListeners$i.attachedListener, getAttachOptions(_eventListeners$i.optionsOrUseCapture));
			}
			parentHostFiber.appendChild(temp);
			event = temp.dispatchEvent(event);
			if (eventListeners) for (i = 0; i < eventListeners.length; i++) _eventListeners$i = eventListeners[i], temp.removeEventListener(_eventListeners$i.type, _eventListeners$i.attachedListener, getAttachOptions(_eventListeners$i.optionsOrUseCapture));
			parentHostFiber.removeChild(temp);
			return event;
		}
		return parentHostFiber.dispatchEvent(event);
	};
	FragmentInstance.prototype.focus = function(focusOptions) {
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !0, setFocusOnFiberIfFocusable, focusOptions, void 0, void 0);
	};
	function setFocusOnFiberIfFocusable(fiber, focusOptions) {
		if (6 === fiber.tag) return !1;
		fiber = getInstanceFromHostFiber(fiber);
		return setFocusIfFocusable(fiber, focusOptions);
	}
	FragmentInstance.prototype.focusLast = function(focusOptions) {
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !0, collectChildren, children, void 0, void 0);
		for (var i = children.length - 1; 0 <= i && !setFocusOnFiberIfFocusable(children[i], focusOptions); i--);
	};
	function collectChildren(child, collection) {
		collection.push(child);
		return !1;
	}
	FragmentInstance.prototype.blur = function() {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		null !== parentHostFiber && (parentHostFiber = getInstanceFromHostFiber(parentHostFiber), parentHostFiber = getOwnerDocumentFromRootContainer(parentHostFiber).activeElement, null !== parentHostFiber && traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, blurActiveElementWithinFragment, parentHostFiber, void 0, void 0));
	};
	function blurActiveElementWithinFragment(child, activeElement) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		return child === activeElement || child.contains(activeElement) ? (activeElement.blur(), !0) : !1;
	}
	FragmentInstance.prototype.observeUsing = function(observer) {
		null === this._observers && (this._observers = /* @__PURE__ */ new Set());
		this._observers.add(observer);
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, observeChild, observer, void 0, void 0);
	};
	function observeChild(child, observer) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		observer.observe(child);
		return !1;
	}
	FragmentInstance.prototype.unobserveUsing = function(observer) {
		var observers = this._observers;
		if (null !== observers && observers.has(observer)) {
			observers.delete(observer);
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, unobserveChild, observer, void 0, void 0);
			for (var i = observers = 0; i < pendingIntersectionUnobserves.length; i++) {
				var pending = pendingIntersectionUnobserves[i];
				pending.fragmentInstance === this && pending.observer === observer ? observer.unobserve(pending.instance) : pendingIntersectionUnobserves[observers++] = pending;
			}
			pendingIntersectionUnobserves.length = observers;
		}
	};
	function unobserveChild(child, observer) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		observer.unobserve(child);
		return !1;
	}
	var pendingIntersectionUnobserves = [], intersectionUnobserveScheduled = !1;
	function schedulePendingIntersectionUnobserve(fragmentInstance, observer, instance) {
		pendingIntersectionUnobserves.push({
			fragmentInstance,
			observer,
			instance
		});
		intersectionUnobserveScheduled || (intersectionUnobserveScheduled = !0, requestPostPaintCallback(function() {
			intersectionUnobserveScheduled = !1;
			var pending = pendingIntersectionUnobserves;
			pendingIntersectionUnobserves = [];
			for (var i = 0; i < pending.length; i++) {
				var item = pending[i];
				item.observer.unobserve(item.instance);
			}
		}));
	}
	FragmentInstance.prototype.getClientRects = function() {
		var rects = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectClientRects, rects, void 0, void 0);
		return rects;
	};
	function collectClientRects(child, rects) {
		if (6 === child.tag) {
			child = child.stateNode;
			var range = child.ownerDocument.createRange();
			range.selectNodeContents(child);
			rects.push.apply(rects, range.getClientRects());
		} else child = getInstanceFromHostFiber(child), rects.push.apply(rects, child.getClientRects());
		return !1;
	}
	FragmentInstance.prototype.getRootNode = function(getRootNodeOptions) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		return null === parentHostFiber ? this : getInstanceFromHostFiber(parentHostFiber).getRootNode(getRootNodeOptions);
	};
	FragmentInstance.prototype.compareDocumentPosition = function(otherNode) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		if (null === parentHostFiber) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectChildren, children, void 0, void 0);
		var parentHostInstance = getInstanceFromHostFiber(parentHostFiber);
		if (0 === children.length) {
			children = parentHostInstance;
			if (fiberIsPortaledIntoHost(this._fragmentFiber)) {
				a: {
					for (parentHostFiber = this._fragmentFiber.return; null !== parentHostFiber;) {
						if (4 === parentHostFiber.tag) {
							parentHostFiber = parentHostFiber.stateNode.containerInfo;
							break a;
						}
						if (3 === parentHostFiber.tag || 5 === parentHostFiber.tag || 27 === parentHostFiber.tag) break;
						parentHostFiber = parentHostFiber.return;
					}
					parentHostFiber = null;
				}
				null != parentHostFiber && (children = parentHostFiber);
			}
			parentHostFiber = this._fragmentFiber;
			var result = parentHostInstance = children.compareDocumentPosition(otherNode);
			children === otherNode ? result = Node.DOCUMENT_POSITION_CONTAINS : parentHostInstance & Node.DOCUMENT_POSITION_CONTAINED_BY && (children = getFragmentInstanceOrTextInstanceSiblings(parentHostFiber)[1], null === children ? result = Node.DOCUMENT_POSITION_PRECEDING : (otherNode = getInstanceFromHostFiber(children).compareDocumentPosition(otherNode), result = 0 === otherNode || otherNode & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING));
			return result |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		parentHostFiber = getInstanceFromHostFiber(children[0]);
		result = getInstanceFromHostFiber(children[children.length - 1]);
		var parentHostInstanceFromDOM = fiberIsPortaledIntoHost(this._fragmentFiber) ? parentHostFiber.parentElement : parentHostInstance;
		if (null == parentHostInstanceFromDOM) return Node.DOCUMENT_POSITION_DISCONNECTED;
		parentHostInstance = parentHostInstanceFromDOM.compareDocumentPosition(parentHostFiber) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		parentHostInstanceFromDOM = parentHostInstanceFromDOM.compareDocumentPosition(result) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var firstResult = parentHostFiber.compareDocumentPosition(otherNode), lastResult = result.compareDocumentPosition(otherNode), otherNodeIsWithinFirstOrLastChild = firstResult & Node.DOCUMENT_POSITION_CONTAINED_BY || lastResult & Node.DOCUMENT_POSITION_CONTAINED_BY;
		lastResult = parentHostInstance && parentHostInstanceFromDOM && firstResult & Node.DOCUMENT_POSITION_FOLLOWING && lastResult & Node.DOCUMENT_POSITION_PRECEDING;
		parentHostFiber = parentHostInstance && parentHostFiber === otherNode || parentHostInstanceFromDOM && result === otherNode || otherNodeIsWithinFirstOrLastChild || lastResult ? Node.DOCUMENT_POSITION_CONTAINED_BY : !parentHostInstance && parentHostFiber === otherNode || !parentHostInstanceFromDOM && result === otherNode ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : firstResult;
		return parentHostFiber & Node.DOCUMENT_POSITION_DISCONNECTED || parentHostFiber & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || validateDocumentPositionWithFiberTree(parentHostFiber, this._fragmentFiber, children[0], children[children.length - 1], otherNode) ? parentHostFiber : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function validateDocumentPositionWithFiberTree(documentPosition, fragmentFiber, precedingBoundaryFiber, followingBoundaryFiber, otherNode) {
		var otherFiber = getClosestInstanceFromNode(otherNode);
		if (documentPosition & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (precedingBoundaryFiber = !!otherFiber) a: {
				for (; null !== otherFiber;) {
					if (7 === otherFiber.tag && (otherFiber === fragmentFiber || otherFiber.alternate === fragmentFiber)) {
						precedingBoundaryFiber = !0;
						break a;
					}
					otherFiber = otherFiber.return;
				}
				precedingBoundaryFiber = !1;
			}
			return precedingBoundaryFiber;
		}
		if (documentPosition & Node.DOCUMENT_POSITION_CONTAINS) {
			if (null === otherFiber) return otherFiber = otherNode.ownerDocument, otherNode === otherFiber || otherNode === otherFiber.documentElement || otherNode === otherFiber.body;
			a: {
				otherFiber = fragmentFiber;
				for (fragmentFiber = getFragmentParentInstanceOrContainerFiber(fragmentFiber); null !== otherFiber;) {
					if (!(5 !== otherFiber.tag && 3 !== otherFiber.tag && 27 !== otherFiber.tag || otherFiber !== fragmentFiber && otherFiber.alternate !== fragmentFiber)) {
						otherFiber = !0;
						break a;
					}
					otherFiber = otherFiber.return;
				}
				otherFiber = !1;
			}
			return otherFiber;
		}
		return documentPosition & Node.DOCUMENT_POSITION_PRECEDING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === precedingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(precedingBoundaryFiber, otherFiber, getParentForFragmentAncestors), null === fragmentFiber ? fragmentFiber = !1 : (traverseVisibleInstancesAndTextInstances(fragmentFiber, !0, isFiberPrecedingCheck, otherFiber, precedingBoundaryFiber), otherFiber = searchTarget, searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === followingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(followingBoundaryFiber, otherFiber, getParentForFragmentAncestors), null === fragmentFiber ? fragmentFiber = !1 : (traverseVisibleInstancesAndTextInstances(fragmentFiber, !0, isFiberFollowingCheck, otherFiber, followingBoundaryFiber), otherFiber = searchTarget, searchBoundary = searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : !1;
	}
	function scrollTextNodeIntoView(textNode, resolvedAlignToTop) {
		var range = textNode.ownerDocument.createRange();
		range.selectNodeContents(textNode);
		textNode = range.getBoundingClientRect();
		window.scrollTo(window.scrollX + textNode.left, resolvedAlignToTop ? window.scrollY + textNode.top : window.scrollY + textNode.bottom - window.innerHeight);
	}
	FragmentInstance.prototype.scrollIntoView = function(alignToTop) {
		if ("object" === typeof alignToTop) throw Error(formatProdErrorMessage(566));
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectChildren, children, void 0, void 0);
		var resolvedAlignToTop = !1 !== alignToTop;
		if (0 === children.length) {
			var hostSiblings = getFragmentInstanceOrTextInstanceSiblings(this._fragmentFiber);
			hostSiblings = resolvedAlignToTop ? hostSiblings[1] || hostSiblings[0] || getFragmentParentInstanceOrContainerFiber(this._fragmentFiber) : hostSiblings[0] || hostSiblings[1];
			if (null === hostSiblings) return;
			if (6 === hostSiblings.tag) {
				alignToTop = getInstanceFromHostFiber(hostSiblings);
				scrollTextNodeIntoView(alignToTop, resolvedAlignToTop);
				return;
			}
			hostSiblings = getInstanceFromHostFiber(hostSiblings);
			if (9 !== hostSiblings.nodeType) {
				if (11 === hostSiblings.nodeType) {
					resolvedAlignToTop = "host" in hostSiblings ? hostSiblings.host : null;
					null !== resolvedAlignToTop && resolvedAlignToTop.scrollIntoView(alignToTop);
					return;
				}
				hostSiblings.scrollIntoView(alignToTop);
			}
		}
		for (hostSiblings = resolvedAlignToTop ? children.length - 1 : 0; hostSiblings !== (resolvedAlignToTop ? -1 : children.length);) {
			var child = children[hostSiblings];
			6 === child.tag ? (child = getInstanceFromHostFiber(child), scrollTextNodeIntoView(child, resolvedAlignToTop)) : getInstanceFromHostFiber(child).scrollIntoView(alignToTop);
			hostSiblings += resolvedAlignToTop ? -1 : 1;
		}
	};
	function addFragmentHandleToFiber(child, fragmentInstance) {
		child = getInstanceFromHostFiber(child);
		addFragmentHandleToInstance(child, fragmentInstance);
		return !1;
	}
	function addFragmentHandleToInstance(instance, fragmentInstance) {
		instance.reactFragments ??= /* @__PURE__ */ new Set();
		instance.reactFragments.add(fragmentInstance);
	}
	function commitNewChildToFragmentInstance(childInstance, fragmentInstance) {
		var eventListeners = fragmentInstance._eventListeners;
		if (null !== eventListeners) for (var i$jscomp$0 = 0; i$jscomp$0 < eventListeners.length; i$jscomp$0++) {
			var _eventListeners$i3 = eventListeners[i$jscomp$0];
			childInstance.addEventListener(_eventListeners$i3.type, _eventListeners$i3.attachedListener, getAttachOptions(_eventListeners$i3.optionsOrUseCapture));
		}
		3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
			for (var writeIdx = 0, i = 0; i < pendingIntersectionUnobserves.length; i++) {
				var pending = pendingIntersectionUnobserves[i];
				if (pending.fragmentInstance !== fragmentInstance || pending.observer !== observer || pending.instance !== childInstance) pendingIntersectionUnobserves[writeIdx++] = pending;
			}
			pendingIntersectionUnobserves.length = writeIdx;
			observer.observe(childInstance);
		}), addFragmentHandleToInstance(childInstance, fragmentInstance));
	}
	function deleteChildFromFragmentInstance(childInstance, fragmentInstance) {
		var eventListeners = fragmentInstance._eventListeners;
		if (null !== eventListeners) for (var i = 0; i < eventListeners.length; i++) {
			var _eventListeners$i4 = eventListeners[i];
			childInstance.removeEventListener(_eventListeners$i4.type, _eventListeners$i4.attachedListener, getAttachOptions(_eventListeners$i4.optionsOrUseCapture));
		}
		3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
			"string" === typeof observer.rootMargin ? schedulePendingIntersectionUnobserve(fragmentInstance, observer, childInstance) : observer.unobserve(childInstance);
		}), null != childInstance.reactFragments && childInstance.reactFragments.delete(fragmentInstance));
	}
	function clearContainerSparingly(container) {
		var nextNode = container.firstChild;
		nextNode && 10 === nextNode.nodeType && (nextNode = nextNode.nextSibling);
		for (; nextNode;) {
			var node = nextNode;
			nextNode = nextNode.nextSibling;
			switch (node.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					clearContainerSparingly(node);
					detachDeletedInstance(node);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if ("stylesheet" === node.rel.toLowerCase()) continue;
			}
			container.removeChild(node);
		}
	}
	function canHydrateInstance(instance, type, props, inRootOrSingleton) {
		for (; 1 === instance.nodeType;) {
			var anyProps = props;
			if (instance.nodeName.toLowerCase() !== type.toLowerCase()) {
				if (!inRootOrSingleton && ("INPUT" !== instance.nodeName || "hidden" !== instance.type)) break;
			} else if (!inRootOrSingleton) if ("input" === type && "hidden" === instance.type) {
				var name = null == anyProps.name ? null : "" + anyProps.name;
				if ("hidden" === anyProps.type && instance.getAttribute("name") === name) return instance;
			} else return instance;
			else if (!instance[internalHoistableMarker]) switch (type) {
				case "meta":
					if (!instance.hasAttribute("itemprop")) break;
					return instance;
				case "link":
					name = instance.getAttribute("rel");
					if ("stylesheet" === name && instance.hasAttribute("data-precedence")) break;
					else if (name !== anyProps.rel || instance.getAttribute("href") !== (null == anyProps.href || "" === anyProps.href ? null : anyProps.href) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin) || instance.getAttribute("title") !== (null == anyProps.title ? null : anyProps.title)) break;
					return instance;
				case "style":
					if (instance.hasAttribute("data-precedence")) break;
					return instance;
				case "script":
					name = instance.getAttribute("src");
					if ((name !== (null == anyProps.src ? null : anyProps.src) || instance.getAttribute("type") !== (null == anyProps.type ? null : anyProps.type) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin)) && name && instance.hasAttribute("async") && !instance.hasAttribute("itemprop")) break;
					return instance;
				default: return instance;
			}
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) break;
		}
		return null;
	}
	function canHydrateTextInstance(instance, text, inRootOrSingleton) {
		if ("" === text) return null;
		for (; 3 !== instance.nodeType;) {
			if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton) return null;
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) return null;
		}
		return instance;
	}
	function canHydrateHydrationBoundary(instance, inRootOrSingleton) {
		for (; 8 !== instance.nodeType;) {
			if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton) return null;
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) return null;
		}
		return instance;
	}
	function isSuspenseInstancePending(instance) {
		return "$?" === instance.data || "$~" === instance.data;
	}
	function isSuspenseInstanceFallback(instance) {
		return "$!" === instance.data || "$?" === instance.data && "loading" !== instance.ownerDocument.readyState;
	}
	function registerSuspenseInstanceRetry(instance, callback) {
		var ownerDocument = instance.ownerDocument;
		if ("$~" === instance.data) instance._reactRetry = callback;
		else if ("$?" !== instance.data || "loading" !== ownerDocument.readyState) callback();
		else {
			var listener = function() {
				callback();
				ownerDocument.removeEventListener("DOMContentLoaded", listener);
			};
			ownerDocument.addEventListener("DOMContentLoaded", listener);
			instance._reactRetry = listener;
		}
	}
	function getNextHydratable(node) {
		for (; null != node; node = node.nextSibling) {
			var nodeType = node.nodeType;
			if (1 === nodeType || 3 === nodeType) break;
			if (8 === nodeType) {
				nodeType = node.data;
				if ("$" === nodeType || "$!" === nodeType || "$?" === nodeType || "$~" === nodeType || "&" === nodeType || "F!" === nodeType || "F" === nodeType) break;
				if ("/$" === nodeType || "/&" === nodeType) return null;
			}
		}
		return node;
	}
	var previousHydratableOnEnteringScopedSingleton = null;
	function getNextHydratableInstanceAfterHydrationBoundary(hydrationInstance) {
		hydrationInstance = hydrationInstance.nextSibling;
		for (var depth = 0; hydrationInstance;) {
			if (8 === hydrationInstance.nodeType) {
				var data = hydrationInstance.data;
				if ("/$" === data || "/&" === data) {
					if (0 === depth) return getNextHydratable(hydrationInstance.nextSibling);
					depth--;
				} else "$" !== data && "$!" !== data && "$?" !== data && "$~" !== data && "&" !== data || depth++;
			}
			hydrationInstance = hydrationInstance.nextSibling;
		}
		return null;
	}
	function getParentHydrationBoundary(targetInstance) {
		targetInstance = targetInstance.previousSibling;
		for (var depth = 0; targetInstance;) {
			if (8 === targetInstance.nodeType) {
				var data = targetInstance.data;
				if ("$" === data || "$!" === data || "$?" === data || "$~" === data || "&" === data) {
					if (0 === depth) return targetInstance;
					depth--;
				} else "/$" !== data && "/&" !== data || depth++;
			}
			targetInstance = targetInstance.previousSibling;
		}
		return null;
	}
	function setFocusIfFocusable(node, focusOptions) {
		function handleFocus() {
			didFocus = !0;
		}
		if (node.ownerDocument.activeElement === node) return !0;
		var didFocus = !1;
		try {
			node.ownerDocument.addEventListener("focus", handleFocus, !0), (node.focus || HTMLElement.prototype.focus).call(node, focusOptions);
		} finally {
			node.ownerDocument.removeEventListener("focus", handleFocus, !0);
		}
		return didFocus;
	}
	function requestPostPaintCallback(callback) {
		localRequestAnimationFrame(function() {
			localRequestAnimationFrame(function(time) {
				return callback(time);
			});
		});
	}
	function resolveSingletonInstance(type, props, rootContainerInstance) {
		props = getOwnerDocumentFromRootContainer(rootContainerInstance);
		switch (type) {
			case "html":
				type = props.documentElement;
				if (!type) throw Error(formatProdErrorMessage(452));
				return type;
			case "head":
				type = props.head;
				if (!type) throw Error(formatProdErrorMessage(453));
				return type;
			case "body":
				type = props.body;
				if (!type) throw Error(formatProdErrorMessage(454));
				return type;
			default: throw Error(formatProdErrorMessage(451));
		}
	}
	function releaseSingletonInstance(instance, type, props) {
		for (var propKey in props) {
			var propValue = props[propKey];
			props.hasOwnProperty(propKey) && null != propValue && setProp(instance, type, propKey, null, emptyProps, propValue);
		}
		null != props.dangerouslySetInnerHTML && (instance.textContent = "");
		instance.onclick === noop$1 && (instance.onclick = null);
		detachDeletedInstance(instance);
	}
	function clearSingletonPreambleContribution(instance) {
		for (var attributes = instance.attributes; attributes.length;) instance.removeAttributeNode(attributes[0]);
		detachDeletedInstance(instance);
	}
	var preloadPropsMap = /* @__PURE__ */ new Map(), preconnectsSet = /* @__PURE__ */ new Set();
	function getHoistableRoot(container) {
		if ("function" === typeof container.getRootNode) {
			var rootNode = container.getRootNode();
			if (9 === rootNode.nodeType || 11 === rootNode.nodeType) return rootNode;
		}
		return 9 === container.nodeType ? container : container.ownerDocument;
	}
	var previousDispatcher = ReactDOMSharedInternals.d;
	ReactDOMSharedInternals.d = {
		f: flushSyncWork,
		r: requestFormReset,
		D: prefetchDNS,
		C: preconnect,
		L: preload,
		m: preloadModule,
		X: preinitScript,
		S: preinitStyle,
		M: preinitModuleScript
	};
	function flushSyncWork() {
		var previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork$1();
		return previousWasRendering || wasRendering;
	}
	function requestFormReset(form) {
		var formInst = getInstanceFromNode(form);
		null !== formInst && 5 === formInst.tag && "form" === formInst.type ? requestFormReset$1(formInst) : previousDispatcher.r(form);
	}
	var globalDocument = "undefined" === typeof document ? null : document;
	function preconnectAs(rel, href, crossOrigin) {
		var ownerDocument = globalDocument;
		if (ownerDocument && "string" === typeof href && href) {
			var limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href);
			limitedEscapedHref = "link[rel=\"" + rel + "\"][href=\"" + limitedEscapedHref + "\"]";
			"string" === typeof crossOrigin && (limitedEscapedHref += "[crossorigin=\"" + crossOrigin + "\"]");
			preconnectsSet.has(limitedEscapedHref) || (preconnectsSet.add(limitedEscapedHref), rel = {
				rel,
				crossOrigin,
				href
			}, null === ownerDocument.querySelector(limitedEscapedHref) && (href = ownerDocument.createElement("link"), setInitialProperties(href, "link", rel), markNodeAsHoistable(href), ownerDocument.head.appendChild(href)));
		}
	}
	function prefetchDNS(href) {
		previousDispatcher.D(href);
		preconnectAs("dns-prefetch", href, null);
	}
	function preconnect(href, crossOrigin) {
		previousDispatcher.C(href, crossOrigin);
		preconnectAs("preconnect", href, crossOrigin);
	}
	function preload(href, as, options) {
		previousDispatcher.L(href, as, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href && as) {
			var preloadSelector = "link[rel=\"preload\"][as=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(as) + "\"]";
			"image" === as ? options && options.imageSrcSet ? (preloadSelector += "[imagesrcset=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSrcSet) + "\"]", "string" === typeof options.imageSizes && (preloadSelector += "[imagesizes=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSizes) + "\"]")) : preloadSelector += "[href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]" : preloadSelector += "[href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]";
			var key = preloadSelector;
			switch (as) {
				case "style":
					key = getStyleKey(href);
					break;
				case "script": key = getScriptKey(href);
			}
			if (!(preloadPropsMap.has(key) || (href = assign({
				rel: "preload",
				href: "image" === as && options && options.imageSrcSet ? void 0 : href,
				as
			}, options), preloadPropsMap.set(key, href), null !== ownerDocument.querySelector(preloadSelector) || "style" === as && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)) || "script" === as && ownerDocument.querySelector(getScriptSelectorFromKey(key))))) {
				var instance = ownerDocument.createElement("link");
				setInitialProperties(instance, "link", href);
				"style" === as && (instance[internalLoadPendingKey] = !0, instance.onload = instance.onerror = function() {
					clearPendingLoadOnNode(instance);
				});
				markNodeAsHoistable(instance);
				ownerDocument.head.appendChild(instance);
			}
		}
	}
	function preloadModule(href, options) {
		previousDispatcher.m(href, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href) {
			var as = options && "string" === typeof options.as ? options.as : "script", preloadSelector = "link[rel=\"modulepreload\"][as=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(as) + "\"][href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]", key = preloadSelector;
			switch (as) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": key = getScriptKey(href);
			}
			if (!preloadPropsMap.has(key) && (href = assign({
				rel: "modulepreload",
				href
			}, options), preloadPropsMap.set(key, href), null === ownerDocument.querySelector(preloadSelector))) {
				switch (as) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (ownerDocument.querySelector(getScriptSelectorFromKey(key))) return;
				}
				as = ownerDocument.createElement("link");
				setInitialProperties(as, "link", href);
				markNodeAsHoistable(as);
				ownerDocument.head.appendChild(as);
			}
		}
	}
	function preinitStyle(href, precedence, options) {
		previousDispatcher.S(href, precedence, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href) {
			var styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
			precedence = precedence || "default";
			var resource = styles.get(key);
			if (!resource) {
				var state = {
					loading: 0,
					preload: null
				};
				if (resource = ownerDocument.querySelector(getStylesheetSelectorFromKey(key))) state.loading = 5;
				else {
					href = assign({
						rel: "stylesheet",
						href,
						"data-precedence": precedence
					}, options);
					(options = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(href, options);
					var link = resource = ownerDocument.createElement("link");
					markNodeAsHoistable(link);
					setInitialProperties(link, "link", href);
					link._p = new Promise(function(resolve, reject) {
						link.onload = resolve;
						link.onerror = reject;
					});
					link.addEventListener("load", function() {
						state.loading |= 1;
					});
					link.addEventListener("error", function() {
						state.loading |= 2;
					});
					state.loading |= 4;
					insertStylesheet(resource, precedence, ownerDocument);
				}
				resource = {
					type: "stylesheet",
					instance: resource,
					count: 1,
					state
				};
				styles.set(key, resource);
			}
		}
	}
	function preinitScript(src, options) {
		previousDispatcher.X(src, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && src) {
			var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
			resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({
				src,
				async: !0
			}, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
				type: "script",
				instance: resource,
				count: 1,
				state: null
			}, scripts.set(key, resource));
		}
	}
	function preinitModuleScript(src, options) {
		previousDispatcher.M(src, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && src) {
			var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
			resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({
				src,
				async: !0,
				type: "module"
			}, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
				type: "script",
				instance: resource,
				count: 1,
				state: null
			}, scripts.set(key, resource));
		}
	}
	function getResource(type, currentProps, pendingProps, currentResource) {
		var JSCompiler_inline_result = (JSCompiler_inline_result = rootInstanceStackCursor.current) ? getHoistableRoot(JSCompiler_inline_result) : null;
		if (!JSCompiler_inline_result) throw Error(formatProdErrorMessage(446));
		switch (type) {
			case "meta":
			case "title": return null;
			case "style": return "string" === typeof pendingProps.precedence && "string" === typeof pendingProps.href ? (pendingProps = getStyleKey(pendingProps.href), currentProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, currentProps.set(pendingProps, currentResource)), currentResource) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if ("stylesheet" === pendingProps.rel && "string" === typeof pendingProps.href && "string" === typeof pendingProps.precedence) {
					type = getStyleKey(pendingProps.href);
					var styles$268 = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, resource$269 = styles$268.get(type);
					resource$269 || (JSCompiler_inline_result = JSCompiler_inline_result.ownerDocument || JSCompiler_inline_result, resource$269 = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, styles$268.set(type, resource$269), (styles$268 = JSCompiler_inline_result.querySelector(getStylesheetSelectorFromKey(type))) ? styles$268._p || (resource$269.instance = styles$268, resource$269.state.loading = 5) : (styles$268 = preloadPropsMap.get(type), styles$268 || (styles$268 = {
						rel: "preload",
						as: "style",
						href: pendingProps.href,
						crossOrigin: pendingProps.crossOrigin,
						integrity: pendingProps.integrity,
						media: pendingProps.media,
						hrefLang: pendingProps.hrefLang,
						referrerPolicy: pendingProps.referrerPolicy
					}, preloadPropsMap.set(type, styles$268)), preloadStylesheet(JSCompiler_inline_result, type, styles$268, resource$269.state)));
					if (currentProps && null === currentResource) throw Error(formatProdErrorMessage(528, ""));
					return resource$269;
				}
				if (currentProps && null !== currentResource) throw Error(formatProdErrorMessage(529, ""));
				return null;
			case "script": return currentProps = pendingProps.async, pendingProps = pendingProps.src, "string" === typeof pendingProps && currentProps && "function" !== typeof currentProps && "symbol" !== typeof currentProps ? (pendingProps = getScriptKey(pendingProps), currentProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableScripts, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, currentProps.set(pendingProps, currentResource)), currentResource) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(formatProdErrorMessage(444, type));
		}
	}
	function getStyleKey(href) {
		return "href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"";
	}
	function getStylesheetSelectorFromKey(key) {
		return "link[rel=\"stylesheet\"][" + key + "]";
	}
	function stylesheetPropsFromRawProps(rawProps) {
		return assign({}, rawProps, {
			"data-precedence": rawProps.precedence,
			precedence: null
		});
	}
	function preloadStylesheet(ownerDocument, key, preloadProps, state) {
		if (key = ownerDocument.querySelector("link[rel=\"preload\"][as=\"style\"][" + key + "]")) {
			if (!0 !== key[internalLoadPendingKey]) {
				state.loading = 1;
				return;
			}
		} else key = ownerDocument.createElement("link"), key[internalLoadPendingKey] = !0, key.onload = key.onerror = clearPendingLoadOnNode.bind(null, key), setInitialProperties(key, "link", preloadProps), markNodeAsHoistable(key), ownerDocument.head.appendChild(key);
		state.preload = key;
		key.addEventListener("load", function() {
			return state.loading |= 1;
		});
		key.addEventListener("error", function() {
			return state.loading |= 2;
		});
	}
	function getScriptKey(src) {
		return "[src=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(src) + "\"]";
	}
	function getScriptSelectorFromKey(key) {
		return "script[async]" + key;
	}
	function acquireResource(hoistableRoot, resource, props) {
		resource.count++;
		if (null === resource.instance) switch (resource.type) {
			case "style":
				var instance = hoistableRoot.querySelector("style[data-href~=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(props.href) + "\"]");
				if (instance) return resource.instance = instance, markNodeAsHoistable(instance), instance;
				var styleProps = assign({}, props, {
					"data-href": props.href,
					"data-precedence": props.precedence,
					href: null,
					precedence: null
				});
				instance = (hoistableRoot.ownerDocument || hoistableRoot).createElement("style");
				markNodeAsHoistable(instance);
				setInitialProperties(instance, "style", styleProps);
				insertStylesheet(instance, props.precedence, hoistableRoot);
				return resource.instance = instance;
			case "stylesheet":
				styleProps = getStyleKey(props.href);
				var instance$274 = hoistableRoot.querySelector(getStylesheetSelectorFromKey(styleProps));
				if (instance$274) return resource.state.loading |= 4, resource.instance = instance$274, markNodeAsHoistable(instance$274), instance$274;
				instance = stylesheetPropsFromRawProps(props);
				(styleProps = preloadPropsMap.get(styleProps)) && adoptPreloadPropsForStylesheet(instance, styleProps);
				instance$274 = (hoistableRoot.ownerDocument || hoistableRoot).createElement("link");
				markNodeAsHoistable(instance$274);
				var linkInstance = instance$274;
				linkInstance._p = new Promise(function(resolve, reject) {
					linkInstance.onload = resolve;
					linkInstance.onerror = reject;
				});
				setInitialProperties(instance$274, "link", instance);
				resource.state.loading |= 4;
				insertStylesheet(instance$274, props.precedence, hoistableRoot);
				return resource.instance = instance$274;
			case "script":
				instance$274 = getScriptKey(props.src);
				if (styleProps = hoistableRoot.querySelector(getScriptSelectorFromKey(instance$274))) return resource.instance = styleProps, markNodeAsHoistable(styleProps), styleProps;
				instance = props;
				if (styleProps = preloadPropsMap.get(instance$274)) instance = assign({}, props), adoptPreloadPropsForScript(instance, styleProps);
				hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
				styleProps = hoistableRoot.createElement("script");
				markNodeAsHoistable(styleProps);
				setInitialProperties(styleProps, "link", instance);
				hoistableRoot.head.appendChild(styleProps);
				return resource.instance = styleProps;
			case "void": return null;
			default: throw Error(formatProdErrorMessage(443, resource.type));
		}
		else "stylesheet" === resource.type && 0 === (resource.state.loading & 4) && (instance = resource.instance, resource.state.loading |= 4, insertStylesheet(instance, props.precedence, hoistableRoot));
		return resource.instance;
	}
	function insertStylesheet(instance, precedence, root) {
		for (var nodes = root.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last, i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			if (node.dataset.precedence === precedence) prior = node;
			else if (prior !== last) break;
		}
		prior ? prior.parentNode.insertBefore(instance, prior.nextSibling) : (precedence = 9 === root.nodeType ? root.head : root, precedence.insertBefore(instance, precedence.firstChild));
	}
	function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
		stylesheetProps.crossOrigin ??= preloadProps.crossOrigin;
		stylesheetProps.referrerPolicy ??= preloadProps.referrerPolicy;
		stylesheetProps.title ??= preloadProps.title;
	}
	function adoptPreloadPropsForScript(scriptProps, preloadProps) {
		scriptProps.crossOrigin ??= preloadProps.crossOrigin;
		scriptProps.referrerPolicy ??= preloadProps.referrerPolicy;
		scriptProps.integrity ??= preloadProps.integrity;
	}
	var tagCaches = null;
	function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
		if (null === tagCaches) {
			var cache = /* @__PURE__ */ new Map();
			var caches = tagCaches = /* @__PURE__ */ new Map();
			caches.set(ownerDocument, cache);
		} else caches = tagCaches, cache = caches.get(ownerDocument), cache || (cache = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache));
		if (cache.has(type)) return cache;
		cache.set(type, null);
		ownerDocument = ownerDocument.getElementsByTagName(type);
		for (caches = 0; caches < ownerDocument.length; caches++) {
			var node = ownerDocument[caches];
			if (!(node[internalHoistableMarker] || node[internalInstanceKey] || "link" === type && "stylesheet" === node.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== node.namespaceURI) {
				var nodeKey = node.getAttribute(keyAttribute) || "";
				nodeKey = type + nodeKey;
				var existing = cache.get(nodeKey);
				existing ? existing.push(node) : cache.set(nodeKey, [node]);
			}
		}
		return cache;
	}
	function mountHoistable(hoistableRoot, type, instance) {
		hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
		hoistableRoot.head.insertBefore(instance, "title" === type ? hoistableRoot.querySelector("head > title") : null);
	}
	function isHostHoistableType(type, props, hostContext) {
		if (1 === hostContext || null != props.itemProp) return !1;
		switch (type) {
			case "meta":
			case "title": return !0;
			case "style":
				if ("string" !== typeof props.precedence || "string" !== typeof props.href || "" === props.href) break;
				return !0;
			case "link":
				if ("string" !== typeof props.rel || "string" !== typeof props.href || "" === props.href || props.onLoad || props.onError) break;
				switch (props.rel) {
					case "stylesheet": return type = props.disabled, "string" === typeof props.precedence && null == type;
					default: return !0;
				}
			case "script": if (props.async && "function" !== typeof props.async && "symbol" !== typeof props.async && !props.onLoad && !props.onError && props.src && "string" === typeof props.src) return !0;
		}
		return !1;
	}
	function maySuspendCommit(type, props) {
		return "img" === type && null != props.src && "" !== props.src && null == props.onLoad && "lazy" !== props.loading;
	}
	function preloadResource(resource) {
		return "stylesheet" === resource.type && 0 === (resource.state.loading & 3) ? !1 : !0;
	}
	function estimateImageBytes(instance) {
		return (instance.width || 100) * (instance.height || 100) * ("number" === typeof devicePixelRatio ? devicePixelRatio : 1) * .25;
	}
	function suspendInstance(state, instance) {
		"function" === typeof instance.decode && (state.imgCount++, instance.complete || (state.imgBytes += estimateImageBytes(instance), state.suspenseyImages.push(instance)), state = onUnsuspendImg.bind(state), instance.decode().then(state, state));
	}
	function suspendResource(state, hoistableRoot, resource, props) {
		if ("stylesheet" === resource.type && ("string" !== typeof props.media || !1 !== matchMedia(props.media).matches) && 0 === (resource.state.loading & 4)) {
			if (null === resource.instance) {
				var key = getStyleKey(props.href), instance = hoistableRoot.querySelector(getStylesheetSelectorFromKey(key));
				if (instance) {
					hoistableRoot = instance._p;
					null !== hoistableRoot && "object" === typeof hoistableRoot && "function" === typeof hoistableRoot.then && (state.count++, state = onUnsuspend.bind(state), hoistableRoot.then(state, state));
					resource.state.loading |= 4;
					resource.instance = instance;
					markNodeAsHoistable(instance);
					return;
				}
				instance = hoistableRoot.ownerDocument || hoistableRoot;
				props = stylesheetPropsFromRawProps(props);
				(key = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(props, key);
				instance = instance.createElement("link");
				markNodeAsHoistable(instance);
				var linkInstance = instance;
				linkInstance._p = new Promise(function(resolve, reject) {
					linkInstance.onload = resolve;
					linkInstance.onerror = reject;
				});
				setInitialProperties(instance, "link", props);
				resource.instance = instance;
			}
			null === state.stylesheets && (state.stylesheets = /* @__PURE__ */ new Map());
			state.stylesheets.set(resource, hoistableRoot);
			(hoistableRoot = resource.state.preload) && 0 === (resource.state.loading & 3) && (state.count++, resource = onUnsuspend.bind(state), hoistableRoot.addEventListener("load", resource), hoistableRoot.addEventListener("error", resource));
		}
	}
	var estimatedBytesWithinLimit = 0;
	function waitForCommitToBeReady(state, timeoutOffset) {
		state.stylesheets && 0 === state.count && insertSuspendedStylesheets(state, state.stylesheets);
		return 0 < state.count || 0 < state.imgCount ? function(commit) {
			var stylesheetTimer = setTimeout(function() {
				state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets);
				if (state.unsuspend) {
					var unsuspend = state.unsuspend;
					state.unsuspend = null;
					unsuspend();
				}
			}, 6e4 + timeoutOffset);
			0 < state.imgBytes && 0 === estimatedBytesWithinLimit && (estimatedBytesWithinLimit = 62500 * estimateBandwidth());
			var imgTimer = setTimeout(function() {
				state.waitingForImages = !1;
				if (0 === state.count && (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend)) {
					var unsuspend = state.unsuspend;
					state.unsuspend = null;
					unsuspend();
				}
			}, (state.imgBytes > estimatedBytesWithinLimit ? 50 : 800) + timeoutOffset);
			state.unsuspend = commit;
			return function() {
				state.unsuspend = null;
				clearTimeout(stylesheetTimer);
				clearTimeout(imgTimer);
			};
		} : null;
	}
	function checkIfFullyUnsuspended(state) {
		if (0 === state.count && (0 === state.imgCount || !state.waitingForImages)) {
			if (state.stylesheets) insertSuspendedStylesheets(state, state.stylesheets);
			else if (state.unsuspend) {
				var unsuspend = state.unsuspend;
				state.unsuspend = null;
				unsuspend();
			}
		}
	}
	function onUnsuspend() {
		this.count--;
		checkIfFullyUnsuspended(this);
	}
	function onUnsuspendImg() {
		this.imgCount--;
		checkIfFullyUnsuspended(this);
	}
	var precedencesByRoot = null;
	function insertSuspendedStylesheets(state, resources) {
		state.stylesheets = null;
		null !== state.unsuspend && (state.count++, precedencesByRoot = /* @__PURE__ */ new Map(), resources.forEach(insertStylesheetIntoRoot, state), precedencesByRoot = null, onUnsuspend.call(state));
	}
	function insertStylesheetIntoRoot(root, resource) {
		if (!(resource.state.loading & 4)) {
			var precedences = precedencesByRoot.get(root);
			if (precedences) var last = precedences.get(null);
			else {
				precedences = /* @__PURE__ */ new Map();
				precedencesByRoot.set(root, precedences);
				for (var nodes = root.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0; i < nodes.length; i++) {
					var node = nodes[i];
					if ("LINK" === node.nodeName || "not all" !== node.getAttribute("media")) precedences.set(node.dataset.precedence, node), last = node;
				}
				last && precedences.set(null, last);
			}
			nodes = resource.instance;
			node = nodes.getAttribute("data-precedence");
			i = precedences.get(node) || last;
			i === last && precedences.set(null, nodes);
			precedences.set(node, nodes);
			this.count++;
			last = onUnsuspend.bind(this);
			nodes.addEventListener("load", last);
			nodes.addEventListener("error", last);
			i ? i.parentNode.insertBefore(nodes, i.nextSibling) : (root = 9 === root.nodeType ? root.head : root, root.insertBefore(nodes, root.firstChild));
			resource.state.loading |= 4;
		}
	}
	var HostTransitionContext = {
		$$typeof: REACT_CONTEXT_TYPE,
		Provider: null,
		Consumer: null,
		_currentValue: sharedNotPendingObject,
		_currentValue2: sharedNotPendingObject,
		_threadCount: 0
	};
	function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState) {
		this.tag = 1;
		this.containerInfo = containerInfo;
		this.pingCache = this.current = this.pendingChildren = null;
		this.timeoutHandle = -1;
		this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null;
		this.callbackPriority = 0;
		this.expirationTimes = createLaneMap(-1);
		this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
		this.entanglements = createLaneMap(0);
		this.hiddenUpdates = createLaneMap(null);
		this.identifierPrefix = identifierPrefix;
		this.onUncaughtError = onUncaughtError;
		this.onCaughtError = onCaughtError;
		this.onRecoverableError = onRecoverableError;
		this.pooledCache = null;
		this.pooledCacheLanes = 0;
		this.formState = formState;
		this.transitionTypes = null;
		this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator) {
		containerInfo = new FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState);
		tag = 1;
		!0 === isStrictMode && (tag |= 24);
		isStrictMode = createFiberImplClass(3, null, null, tag);
		containerInfo.current = isStrictMode;
		isStrictMode.stateNode = containerInfo;
		tag = createCache();
		tag.refCount++;
		containerInfo.pooledCache = tag;
		tag.refCount++;
		isStrictMode.memoizedState = {
			element: initialChildren,
			isDehydrated: hydrate,
			cache: tag
		};
		initializeUpdateQueue(isStrictMode);
		return containerInfo;
	}
	function getContextForSubtree(parentComponent) {
		if (!parentComponent) return emptyContextObject;
		parentComponent = emptyContextObject;
		return parentComponent;
	}
	function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
		parentComponent = getContextForSubtree(parentComponent);
		null === container.context ? container.context = parentComponent : container.pendingContext = parentComponent;
		container = createUpdate(lane);
		container.payload = { element };
		callback = void 0 === callback ? null : callback;
		null !== callback && (container.callback = callback);
		element = enqueueUpdate(rootFiber, container, lane);
		null !== element && (scheduleUpdateOnFiber(element, rootFiber, lane), entangleTransitions(element, rootFiber, lane));
	}
	function markRetryLaneImpl(fiber, retryLane) {
		fiber = fiber.memoizedState;
		if (null !== fiber && null !== fiber.dehydrated) {
			var a = fiber.retryLane;
			fiber.retryLane = 0 !== a && a < retryLane ? a : retryLane;
		}
	}
	function markRetryLaneIfNotHydrated(fiber, retryLane) {
		markRetryLaneImpl(fiber, retryLane);
		(fiber = fiber.alternate) && markRetryLaneImpl(fiber, retryLane);
	}
	function attemptContinuousHydration(fiber) {
		if (13 === fiber.tag || 31 === fiber.tag) {
			var root = enqueueConcurrentRenderForLane(fiber, 67108864);
			null !== root && scheduleUpdateOnFiber(root, fiber, 67108864);
			markRetryLaneIfNotHydrated(fiber, 67108864);
		}
	}
	function attemptHydrationAtCurrentPriority(fiber) {
		if (13 === fiber.tag || 31 === fiber.tag) {
			var lane = requestUpdateLane();
			lane = getBumpedLaneForHydrationByLane(lane);
			var root = enqueueConcurrentRenderForLane(fiber, lane);
			null !== root && scheduleUpdateOnFiber(root, fiber, lane);
			markRetryLaneIfNotHydrated(fiber, lane);
		}
	}
	var _enabled = !0;
	function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
		var prevTransition = ReactSharedInternals.T;
		ReactSharedInternals.T = null;
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 2, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
		}
	}
	function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
		var prevTransition = ReactSharedInternals.T;
		ReactSharedInternals.T = null;
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 8, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
		}
	}
	function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		if (_enabled) {
			var blockedOn = findInstanceBlockingEvent(nativeEvent);
			if (null === blockedOn) dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer), clearIfContinuousEvent(domEventName, nativeEvent);
			else if (queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent)) nativeEvent.stopPropagation();
			else if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && -1 < discreteReplayableEvents.indexOf(domEventName)) {
				for (; null !== blockedOn;) {
					var fiber = getInstanceFromNode(blockedOn);
					if (null !== fiber) switch (fiber.tag) {
						case 3:
							fiber = fiber.stateNode;
							if (fiber.current.memoizedState.isDehydrated) {
								var lanes = getHighestPriorityLanes(fiber.pendingLanes);
								if (0 !== lanes) {
									var root = fiber;
									root.pendingLanes |= 2;
									for (root.entangledLanes |= 2; lanes;) {
										var lane = 1 << 31 - clz32(lanes);
										root.entanglements[1] |= lane;
										lanes &= ~lane;
									}
									ensureRootIsScheduled(fiber);
									0 === (executionContext & 6) && (workInProgressRootRenderTargetTime = now() + 500, flushSyncWorkAcrossRoots_impl(0, !1));
								}
							}
							break;
						case 31:
						case 13: root = enqueueConcurrentRenderForLane(fiber, 2), null !== root && scheduleUpdateOnFiber(root, fiber, 2), flushSyncWork$1(), markRetryLaneIfNotHydrated(fiber, 2);
					}
					fiber = findInstanceBlockingEvent(nativeEvent);
					null === fiber && dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer);
					if (fiber === blockedOn) break;
					blockedOn = fiber;
				}
				null !== blockedOn && nativeEvent.stopPropagation();
			} else dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, null, targetContainer);
		}
	}
	function findInstanceBlockingEvent(nativeEvent) {
		nativeEvent = getEventTarget(nativeEvent);
		return findInstanceBlockingTarget(nativeEvent);
	}
	var return_targetInst = null;
	function findInstanceBlockingTarget(targetNode) {
		return_targetInst = null;
		targetNode = getClosestInstanceFromNode(targetNode);
		if (null !== targetNode) {
			var nearestMounted = getNearestMountedFiber(targetNode);
			if (null === nearestMounted) targetNode = null;
			else {
				var tag = nearestMounted.tag;
				if (13 === tag) {
					targetNode = getSuspenseInstanceFromFiber(nearestMounted);
					if (null !== targetNode) return targetNode;
					targetNode = null;
				} else if (31 === tag) {
					targetNode = getActivityInstanceFromFiber(nearestMounted);
					if (null !== targetNode) return targetNode;
					targetNode = null;
				} else if (3 === tag) {
					if (nearestMounted.stateNode.current.memoizedState.isDehydrated) return 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
					targetNode = null;
				} else nearestMounted !== targetNode && (targetNode = null);
			}
		}
		return_targetInst = targetNode;
		return null;
	}
	function getEventPriority(domEventName) {
		switch (domEventName) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (getCurrentPriorityLevel()) {
				case ImmediatePriority: return 2;
				case UserBlockingPriority: return 8;
				case NormalPriority$1:
				case LowPriority: return 32;
				case IdlePriority: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hasScheduledReplayAttempt = !1, queuedFocus = null, queuedDrag = null, queuedMouse = null, queuedPointers = /* @__PURE__ */ new Map(), queuedPointerCaptures = /* @__PURE__ */ new Map(), queuedExplicitHydrationTargets = [], discreteReplayableEvents = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function clearIfContinuousEvent(domEventName, nativeEvent) {
		switch (domEventName) {
			case "focusin":
			case "focusout":
				queuedFocus = null;
				break;
			case "dragenter":
			case "dragleave":
				queuedDrag = null;
				break;
			case "mouseover":
			case "mouseout":
				queuedMouse = null;
				break;
			case "pointerover":
			case "pointerout":
				queuedPointers.delete(nativeEvent.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": queuedPointerCaptures.delete(nativeEvent.pointerId);
		}
	}
	function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		if (null === existingQueuedEvent || existingQueuedEvent.nativeEvent !== nativeEvent) return existingQueuedEvent = {
			blockedOn,
			domEventName,
			eventSystemFlags,
			nativeEvent,
			targetContainers: [targetContainer]
		}, null !== blockedOn && (blockedOn = getInstanceFromNode(blockedOn), null !== blockedOn && attemptContinuousHydration(blockedOn)), existingQueuedEvent;
		existingQueuedEvent.eventSystemFlags |= eventSystemFlags;
		blockedOn = existingQueuedEvent.targetContainers;
		null !== targetContainer && -1 === blockedOn.indexOf(targetContainer) && blockedOn.push(targetContainer);
		return existingQueuedEvent;
	}
	function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		switch (domEventName) {
			case "focusin": return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(queuedFocus, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "dragenter": return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(queuedDrag, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "mouseover": return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(queuedMouse, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "pointerover":
				var pointerId = nativeEvent.pointerId;
				queuedPointers.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointers.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent));
				return !0;
			case "gotpointercapture": return pointerId = nativeEvent.pointerId, queuedPointerCaptures.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointerCaptures.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent)), !0;
		}
		return !1;
	}
	function attemptExplicitHydrationTarget(queuedTarget) {
		var targetInst = getClosestInstanceFromNode(queuedTarget.target);
		if (null !== targetInst) {
			var nearestMounted = getNearestMountedFiber(targetInst);
			if (null !== nearestMounted) {
				if (targetInst = nearestMounted.tag, 13 === targetInst) {
					if (targetInst = getSuspenseInstanceFromFiber(nearestMounted), null !== targetInst) {
						queuedTarget.blockedOn = targetInst;
						runWithPriority(queuedTarget.priority, function() {
							attemptHydrationAtCurrentPriority(nearestMounted);
						});
						return;
					}
				} else if (31 === targetInst) {
					if (targetInst = getActivityInstanceFromFiber(nearestMounted), null !== targetInst) {
						queuedTarget.blockedOn = targetInst;
						runWithPriority(queuedTarget.priority, function() {
							attemptHydrationAtCurrentPriority(nearestMounted);
						});
						return;
					}
				} else if (3 === targetInst && nearestMounted.stateNode.current.memoizedState.isDehydrated) {
					queuedTarget.blockedOn = 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
					return;
				}
			}
		}
		queuedTarget.blockedOn = null;
	}
	function attemptReplayContinuousQueuedEvent(queuedEvent) {
		if (null !== queuedEvent.blockedOn) return !1;
		for (var targetContainers = queuedEvent.targetContainers; 0 < targetContainers.length;) {
			var nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
			if (null === nextBlockedOn) {
				nextBlockedOn = queuedEvent.nativeEvent;
				var nativeEventClone = new nextBlockedOn.constructor(nextBlockedOn.type, nextBlockedOn);
				currentReplayingEvent = nativeEventClone;
				nextBlockedOn.target.dispatchEvent(nativeEventClone);
				currentReplayingEvent = null;
			} else return targetContainers = getInstanceFromNode(nextBlockedOn), null !== targetContainers && attemptContinuousHydration(targetContainers), queuedEvent.blockedOn = nextBlockedOn, !1;
			targetContainers.shift();
		}
		return !0;
	}
	function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
		attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
	}
	function replayUnblockedEvents() {
		hasScheduledReplayAttempt = !1;
		null !== queuedFocus && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null);
		null !== queuedDrag && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null);
		null !== queuedMouse && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null);
		queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap);
		queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap);
	}
	function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
		queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = !0, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, replayUnblockedEvents)));
	}
	var lastScheduledReplayQueue = null;
	function scheduleReplayQueueIfNeeded(formReplayingQueue) {
		lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, function() {
			lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
			for (var i = 0; i < formReplayingQueue.length; i += 3) {
				var form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
				if ("function" !== typeof submitterOrAction) if (null === findInstanceBlockingTarget(submitterOrAction || form)) continue;
				else break;
				var formInst = getInstanceFromNode(form);
				null !== formInst && (formReplayingQueue.splice(i, 3), i -= 3, startHostTransition(formInst, {
					pending: !0,
					data: formData,
					method: form.method,
					action: submitterOrAction
				}, submitterOrAction, formData));
			}
		}));
	}
	function retryIfBlockedOn(unblocked) {
		function unblock(queuedEvent) {
			return scheduleCallbackIfUnblocked(queuedEvent, unblocked);
		}
		null !== queuedFocus && scheduleCallbackIfUnblocked(queuedFocus, unblocked);
		null !== queuedDrag && scheduleCallbackIfUnblocked(queuedDrag, unblocked);
		null !== queuedMouse && scheduleCallbackIfUnblocked(queuedMouse, unblocked);
		queuedPointers.forEach(unblock);
		queuedPointerCaptures.forEach(unblock);
		for (var i = 0; i < queuedExplicitHydrationTargets.length; i++) {
			var queuedTarget = queuedExplicitHydrationTargets[i];
			queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
		}
		for (; 0 < queuedExplicitHydrationTargets.length && (i = queuedExplicitHydrationTargets[0], null === i.blockedOn);) attemptExplicitHydrationTarget(i), null === i.blockedOn && queuedExplicitHydrationTargets.shift();
		i = (unblocked.ownerDocument || unblocked).$$reactFormReplay;
		if (null != i) for (queuedTarget = 0; queuedTarget < i.length; queuedTarget += 3) {
			var form = i[queuedTarget], submitterOrAction = i[queuedTarget + 1], formProps = form[internalPropsKey] || null;
			if ("function" === typeof submitterOrAction) formProps || scheduleReplayQueueIfNeeded(i);
			else if (formProps) {
				var action = null;
				if (submitterOrAction && submitterOrAction.hasAttribute("formAction")) {
					if (form = submitterOrAction, formProps = submitterOrAction[internalPropsKey] || null) action = formProps.formAction;
					else if (null !== findInstanceBlockingTarget(form)) continue;
				} else action = formProps.action;
				"function" === typeof action ? i[queuedTarget + 1] = action : (i.splice(queuedTarget, 3), queuedTarget -= 3);
				scheduleReplayQueueIfNeeded(i);
			}
		}
	}
	function defaultOnDefaultTransitionIndicator() {
		function handleNavigate(event) {
			event.canIntercept && "react-transition" === event.info && event.intercept({
				handler: function() {
					return new Promise(function(resolve) {
						return pendingResolve = resolve;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function handleNavigateComplete() {
			null !== pendingResolve && (pendingResolve(), pendingResolve = null);
			isCancelled || setTimeout(startFakeNavigation, 20);
		}
		function startFakeNavigation() {
			if (!isCancelled && !navigation.transition) {
				var currentEntry = navigation.currentEntry;
				currentEntry && null != currentEntry.url && navigation.navigate(currentEntry.url, {
					state: currentEntry.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if ("object" === typeof navigation) {
			var isCancelled = !1, pendingResolve = null;
			navigation.addEventListener("navigate", handleNavigate);
			navigation.addEventListener("navigatesuccess", handleNavigateComplete);
			navigation.addEventListener("navigateerror", handleNavigateComplete);
			setTimeout(startFakeNavigation, 100);
			return function() {
				isCancelled = !0;
				navigation.removeEventListener("navigate", handleNavigate);
				navigation.removeEventListener("navigatesuccess", handleNavigateComplete);
				navigation.removeEventListener("navigateerror", handleNavigateComplete);
				null !== pendingResolve && (pendingResolve(), pendingResolve = null);
			};
		}
	}
	function ReactDOMRoot(internalRoot) {
		this._internalRoot = internalRoot;
	}
	ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = function(children) {
		var root = this._internalRoot;
		if (null === root) throw Error(formatProdErrorMessage(409));
		updateContainerImpl(root.current, requestUpdateLane(), children, root, null, null);
	};
	ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = function() {
		var root = this._internalRoot;
		if (null !== root) {
			this._internalRoot = null;
			var container = root.containerInfo;
			updateContainerImpl(root.current, 2, null, root, null, null);
			flushSyncWork$1();
			container[internalContainerInstanceKey] = null;
		}
	};
	function ReactDOMHydrationRoot(internalRoot) {
		this._internalRoot = internalRoot;
	}
	ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = function(target) {
		if (target) {
			var updatePriority = resolveUpdatePriority();
			target = {
				blockedOn: null,
				target,
				priority: updatePriority
			};
			for (var i = 0; i < queuedExplicitHydrationTargets.length && 0 !== updatePriority && updatePriority < queuedExplicitHydrationTargets[i].priority; i++);
			queuedExplicitHydrationTargets.splice(i, 0, target);
			0 === i && attemptExplicitHydrationTarget(target);
		}
	};
	var isomorphicReactPackageVersion$jscomp$inline_2043 = React.version;
	if ("19.3.1" !== isomorphicReactPackageVersion$jscomp$inline_2043) throw Error(formatProdErrorMessage(527, isomorphicReactPackageVersion$jscomp$inline_2043, "19.3.1"));
	ReactDOMSharedInternals.findDOMNode = function(componentOrElement) {
		var fiber = componentOrElement._reactInternals;
		if (void 0 === fiber) {
			if ("function" === typeof componentOrElement.render) throw Error(formatProdErrorMessage(188));
			componentOrElement = Object.keys(componentOrElement).join(",");
			throw Error(formatProdErrorMessage(268, componentOrElement));
		}
		componentOrElement = findCurrentFiberUsingSlowPath(fiber);
		componentOrElement = null !== componentOrElement ? findCurrentHostFiberImpl(componentOrElement) : null;
		componentOrElement = null === componentOrElement ? null : componentOrElement.stateNode;
		return componentOrElement;
	};
	var internals$jscomp$inline_2586 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: ReactSharedInternals,
		reconcilerVersion: "19.3.1"
	};
	if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
		var hook$jscomp$inline_2587 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!hook$jscomp$inline_2587.isDisabled && hook$jscomp$inline_2587.supportsFiber) try {
			rendererID = hook$jscomp$inline_2587.inject(internals$jscomp$inline_2586), injectedHook = hook$jscomp$inline_2587;
		} catch (err) {}
	}
	exports.createRoot = function(container, options) {
		if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
		var isStrictMode = !1, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError;
		null !== options && void 0 !== options && (!0 === options.unstable_strictMode && (isStrictMode = !0), void 0 !== options.identifierPrefix && (identifierPrefix = options.identifierPrefix), void 0 !== options.onUncaughtError && (onUncaughtError = options.onUncaughtError), void 0 !== options.onCaughtError && (onCaughtError = options.onCaughtError), void 0 !== options.onRecoverableError && (onRecoverableError = options.onRecoverableError));
		options = createFiberRoot(container, 1, !1, null, null, isStrictMode, identifierPrefix, null, onUncaughtError, onCaughtError, onRecoverableError, defaultOnDefaultTransitionIndicator);
		container[internalContainerInstanceKey] = options.current;
		listenToAllSupportedEvents(container);
		return new ReactDOMRoot(options);
	};
}));
// node_modules/react-dom/client.js
var require_client = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_client_production();
}));
// src/data/catalog.ts
var import_react = require_react();
var import_client = require_client();
var CATALOG_META = {
	title: "Ranking darmowych chwilówek",
	dataAsOf: "2026-12-25",
	dataAsOfPl: "25.12.2026",
	importantNotice: "WAŻNE: Promocja 0% obowiązuje wyłącznie po spełnieniu warunków regulaminu (zwykle pierwsza pożyczka i terminowa spłata). Pożyczkodawca ocenia zdolność kredytową indywidualnie. Porównuj łączny koszt zobowiązania oraz metodę weryfikacji tożsamości.",
	noScoringNotice: "Nie nadajemy punktów ani pozycji rankingowych - kolejność domyślna ma wyłącznie charakter porządkowy, a ofertę można filtrować i sortować według własnych kryteriów."
};
var DISCREPANCIES = [
	{
		"brand": "Feniko",
		"detail": "Regulamin: 300-3 000 zł / 61 dni, a nie 5 000 zł w darmowej promocji."
	},
	{
		"brand": "InstaFin",
		"detail": "Darmowy zakres zaczyna się od 1 100 zł; niższe kwoty są poza promocją 0%."
	},
	{
		"brand": "Oros / Kuki / Finbo",
		"detail": "Warunek minimum 7 000 zł i pierwsza maksymalna kwota 7 000 zł oznacza de facto darmowość tylko dla 7 000 zł."
	},
	{
		"brand": "Provident",
		"detail": "Strona produktu wymienia dokument potwierdzający dochody - nie jest to wyłącznie dowód osobisty."
	},
	{
		"brand": "Rodzinne Pożyczki",
		"detail": "Regulamin I Edycji wskazuje ważność do 31.12.2026 - wymaga ponownego sprawdzenia od 01.01.2027."
	}
];
var VERIFIED_OFFERS = [
	{
		"id": "instafin",
		"brand": "InstaFin",
		"product": "Pierwsza pożyczka promocyjna",
		"offerUrl": "https://instafin.pl/",
		"legalLender": "INSTAFIN Sp. z o.o. (KRS 0001155038)",
		"operator": "Wniosek przez serwis InstaFin; regulamin nie wskazuje zewnętrznego pośrednika w ofercie",
		"model": "Pożyczkodawca bezpośredni",
		"isDirectModel": true,
		"status": "Aktywna wg regulaminu od 01.09.2026; do odwołania",
		"minPromoAmount": 1100,
		"maxPromoAmount": 5e3,
		"promoTermLabel": "do 30 (regulamin podaje limit maksymalny)",
		"promoTermDays": 30,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 5e3,
		"exampleTermDays": 30,
		"examplePayable": 5e3,
		"verificationFee": 0,
		"optionalServices": "Pakiet Chroń PESEL 100 zł - opcjonalny, nie jest kosztem pożyczki; zakup nie wpływa na decyzję",
		"repeatLoanMax": 9e3,
		"repeatRrso": "297,54% (przykład reprezentatywny dla 1 000 zł / 30 dni)",
		"conditionZero": "Pierwsza pożyczka w serwisie, wcześniej bez pożyczki promocyjnej; kwota wypłacona 1100-5000 zł; spłata najpóźniej w dniu wskazanym w umowie",
		"delayConsequence": "Rabat 100% prowizji i odsetek jest anulowany; wracają standardowe koszty oraz mogą dojść odsetki za opóźnienie",
		"tableNote": "Aktualny regulamin promocji obejmuje darmowy zakres 1 100-5 000 zł na maksymalnie 30 dni.",
		"primarySourceUrl": "https://instafin.pl/",
		"regulationUrl": "https://instafin.pl/wp-content/uploads/2026/09/Regulamin-Promocji-Pierwsza-Pozyczka-Promocyjna-01.09.2026.pdf",
		"requirements": {
			"ageMin": 20,
			"ageMax": 75,
			"citizenship": "Obywatelstwo polskie lub karta stałego pobytu (wg warunków serwisu)",
			"idDocument": "Dowód osobisty; dla cudzoziemców paszport i dokument pobytowy",
			"bankAccount": "Własny rachunek bankowy",
			"verificationMethod": "Aktywna bankowość / potwierdzenie rachunku; wniosek online",
			"incomeDocs": "Bez standardowego zaświadczenia; deklaracja dochodu i pozytywna ocena",
			"requiresIncomeDoc": false,
			"creditworthiness": "Ocena zdolności i ryzyka; sprawdzenie baz kredytowych",
			"registries": "BIK oraz bazy informacji gospodarczej",
			"peselBlock": "PESEL musi umożliwiać ocenę; szczegóły potwierdzić w formularzu",
			"activeLoanLimit": null,
			"channel": "Online",
			"hours": "Wniosek 24/7; obsługa klienta Pn-Pt 8:00-17:00",
			"payoutTime": "Po pozytywnej decyzji przelew ekspresowy; czas zależny od banku",
			"repaymentMethod": "Przelew na rachunek zgodnie z umową",
			"earlyRepayment": "Możliwa; szczegóły umowy",
			"notes": "Sprawdź, czy pakiet Chroń PESEL jest niezaznaczony - opcjonalny 100 zł",
			"sourceUrl": "https://instafin.pl/"
		},
		"costs": {
			"promoAmount": 5e3,
			"promoDays": 30,
			"promoCost": 0,
			"promoTotal": 5e3,
			"promoRrso": "0%",
			"promoBasis": "100% rabatu na prowizję i odsetki przy terminowej spłacie",
			"afterPromoLossCost": null,
			"verificationFeeNote": "0 zł - logowanie do banku (opcjonalnie: Chroń PESEL 100 zł)",
			"standardAmount": "1000",
			"standardDays": 30,
			"standardCost": 120.12,
			"standardRrso": "297,54% (przykład reprezentatywny z 05.03.2026)",
			"delayOutcome": "Promocja anulowana po spóźnieniu; do zapłaty koszty standardowe i odsetki",
			"sourceUrl": "https://instafin.pl/"
		}
	},
	{
		"id": "feniko",
		"brand": "Feniko",
		"product": "Pierwsza pożyczka jednoratalna",
		"offerUrl": "https://feniko.pl/pierwsza-pozyczka-za-darmo",
		"legalLender": "Feniko Finanse Sp. z o.o. (KRS 0000752082)",
		"operator": "Sprzedaż przez stronę Feniko / kanał telefoniczny",
		"model": "Pożyczkodawca bezpośredni",
		"isDirectModel": true,
		"status": "Aktywna w ofercie online",
		"minPromoAmount": 300,
		"maxPromoAmount": 3e3,
		"promoTermLabel": "61",
		"promoTermDays": 61,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 3e3,
		"exampleTermDays": 61,
		"examplePayable": 3e3,
		"verificationFee": 0,
		"optionalServices": null,
		"repeatLoanMax": 7e3,
		"repeatRrso": null,
		"conditionZero": "Nowy pożyczkobiorca, pierwsza umowa; kwota 300-3000 zł (wielokrotność 100 zł), dokładnie 61 dni; pozytywna ocena zdolności kredytowej; dochód nieobciążony egzekucją",
		"delayConsequence": "Warunki promocyjne mogą zostać anulowane; do zapłaty wracają koszty z umowy oraz odsetki za opóźnienie",
		"tableNote": "Dedykowana strona promocji i regulamin wskazują zakres 300-3 000 zł na 61 dni; na części podstron pojawiają się inne limity (do 5 000 zł) - wiążącą kwotę pokazuje formularz umowy.",
		"primarySourceUrl": "https://feniko.pl/pierwsza-pozyczka-za-darmo",
		"regulationUrl": "https://feniko.pl/build/documents/regulamin_promocji_masz_az_tyle.pdf",
		"requirements": {
			"ageMin": 18,
			"ageMax": null,
			"citizenship": "Obywatelstwo polskie lub prawo pobytu i miejsce zamieszkania w Polsce",
			"idDocument": "Dowód osobisty; PESEL i dane identyfikacyjne",
			"bankAccount": "Aktywne osobiste konto bankowe; preferowana wypłata także przez GIRO",
			"verificationMethod": "Weryfikacja danych/rachunku; online lub telefon",
			"incomeDocs": "Udokumentowany stały dochód (np. umowa o pracę, zlecenie, dzieło, emerytura lub renta)",
			"requiresIncomeDoc": true,
			"creditworthiness": "Pozytywna ocena zdolności kredytowej; brak egzekucji dochodu i przesłanek upadłości",
			"registries": "BIK, KRD, ERIF, CRIF, KBIG - wg materiałów serwisu",
			"peselBlock": "Wymagane dane PESEL; aktualne zastrzeżenie może blokować wniosek - sprawdzić w formularzu",
			"activeLoanLimit": null,
			"channel": "Online oraz kanał telefoniczny",
			"hours": "Wniosek online lub telefoniczny",
			"payoutTime": "Wypłata nawet w kilkanaście minut po decyzji (deklaracja strony)",
			"repaymentMethod": "Jednorazowo po 61 dniach",
			"earlyRepayment": "Możliwa; sprawdzić umowę",
			"notes": "Regulamin wskazuje 300-3000 zł i 61 dni; strona wymaga dokumentowanego dochodu",
			"sourceUrl": "https://feniko.pl/pierwsza-pozyczka-za-darmo"
		},
		"costs": {
			"promoAmount": 3e3,
			"promoDays": 61,
			"promoCost": 0,
			"promoTotal": 3e3,
			"promoRrso": "0%",
			"promoBasis": "Przykład promo zgodny z limitem regulaminu",
			"afterPromoLossCost": null,
			"verificationFeeNote": "0 zł - logowanie do banku (Kontomatik)",
			"standardAmount": null,
			"standardDays": null,
			"standardCost": null,
			"standardRrso": null,
			"delayOutcome": "Koszty umowne i odsetki za opóźnienie; trzeba sprawdzić aktualną umowę",
			"sourceUrl": "https://feniko.pl/build/documents/regulamin_promocji_masz_az_tyle.pdf"
		}
	},
	{
		"id": "smart-pozyczka",
		"brand": "Smart Pożyczka",
		"product": "Pierwsza pożyczka za darmo",
		"offerUrl": "https://smartpozyczka.pl/pozyczki-online/pierwsza-pozyczka-za-darmo/",
		"legalLender": "LTU Finance Sp. z o.o. (KRS 0000611492; RIP000405)",
		"operator": "Aventus Group Sp. z o.o. obsługuje profil klienta i przesyła wniosek",
		"model": "Pożyczkodawca + obsługa przez pośrednika",
		"isDirectModel": false,
		"status": "Aktywna wg regulaminu od 01.10.2026; do odwołania",
		"minPromoAmount": 2100,
		"maxPromoAmount": 8e3,
		"promoTermLabel": "65",
		"promoTermDays": 65,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 8e3,
		"exampleTermDays": 65,
		"examplePayable": 8e3,
		"verificationFee": 0,
		"optionalServices": "Weryfikacja przez Kontomatik bez opłaty rejestracyjnej (opcjonalnie przelew 0,01 zł)",
		"repeatLoanMax": 2e4,
		"repeatRrso": "297,52% w przykładzie kolejnej pożyczki 8000 zł/30 dni na stronie",
		"conditionZero": "Pierwsza pożyczka promocyjna, wypłacona kwota 2100-8000 zł, maks. 65 dni, terminowa spłata; pozytywna ocena zdolności; brak niespłaconych zobowiązań wobec pożyczkodawcy i zaległości >6 miesięcy w innych zobowiązaniach; PESEL nie może być zastrzeżony",
		"delayConsequence": "Promocja ulega anulowaniu; naliczane są koszty określone w umowie i odsetki za opóźnienie",
		"tableNote": "Zakres 2100-8000 zł i 65 dni potwierdzony; operator/pośrednik Aventus Group, prawny pożyczkodawca LTU Finance.",
		"primarySourceUrl": "https://smartpozyczka.pl/pozyczki-online/pierwsza-pozyczka-za-darmo/",
		"regulationUrl": "https://admin.smartpozyczka.pl/images/Dokumenty/Pierwsza_Pozyczka_Za_Darmo_SMART_LTU.pdf",
		"requirements": {
			"ageMin": 18,
			"ageMax": null,
			"citizenship": "Osoba fizyczna/konsument; warunki rezydencji sprawdzić w umowie",
			"idDocument": "Dowód osobisty",
			"bankAccount": "Własne konto bankowe z dostępem do bankowości online",
			"verificationMethod": "Kontomatik / natychmiastowa weryfikacja bankowa",
			"incomeDocs": "Dane dochodowe z oświadczenia; przy niewystarczających danych może być wymagane potwierdzenie dokumentami",
			"requiresIncomeDoc": false,
			"creditworthiness": "Pozytywna ocena zdolności; brak niespłaconych zobowiązań wobec pożyczkodawcy; brak zaległości >6 miesięcy w innych zobowiązaniach",
			"registries": "Weryfikacja przez zaufanych dostawców i rejestry; dokładna lista w tym regulaminie niepełna",
			"peselBlock": "PESEL nie może figurować jako zastrzeżony w dniu rozpatrzenia",
			"activeLoanLimit": null,
			"channel": "Online",
			"hours": "Wniosek online; serwis i rejestracja elektroniczna",
			"payoutTime": "Szybka wypłata po akceptacji; brak gwarantowanego SLA w źródle",
			"repaymentMethod": "Jednorazowo po 65 dniach",
			"earlyRepayment": "Możliwa; umowa",
			"notes": "W regulaminie LTU Finance; profil klienta i przekazanie wniosku przez Aventus Group",
			"sourceUrl": "https://smartpozyczka.pl/jak-to-dziala/jak-pozyczac/"
		},
		"costs": {
			"promoAmount": 8e3,
			"promoDays": 65,
			"promoCost": 0,
			"promoTotal": 8e3,
			"promoRrso": "0%",
			"promoBasis": "Przykład 8000 zł/65 dni zgodny z zakresem promocyjnym",
			"afterPromoLossCost": null,
			"verificationFeeNote": "0 zł - logowanie do banku (Kontomatik; alternatywnie przelew 0,01 zł)",
			"standardAmount": "8000",
			"standardDays": 30,
			"standardCost": 960.91,
			"standardRrso": "297,52% (przykład kolejnej pożyczki, 8000 zł/30 dni)",
			"delayOutcome": "Warunki promo anulowane po naruszeniu terminu; wracają koszty umowne",
			"sourceUrl": "https://smartpozyczka.pl/pozyczki-online/pierwsza-pozyczka-za-darmo/"
		}
	},
	{
		"id": "oros",
		"brand": "Oros",
		"product": "Pierwsza pożyczka promocyjna",
		"offerUrl": "https://www.oros.pl/pozyczka",
		"legalLender": "Talaros Sp. z o.o. (kredytodawca wskazany w umowie)",
		"operator": "Fincapital Sp. z o.o.",
		"model": "Pożyczkodawca z pośrednictwem Fincapital",
		"isDirectModel": false,
		"status": "Aktywna w aktualnym kalkulatorze i FAQ",
		"minPromoAmount": 7e3,
		"maxPromoAmount": 7e3,
		"promoTermLabel": "30",
		"promoTermDays": 30,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 7e3,
		"exampleTermDays": 30,
		"examplePayable": 7e3,
		"verificationFee": .01,
		"optionalServices": "Opłata rejestracyjna 0,01 zł z własnego rachunku; nie jest częścią kosztu pożyczki",
		"repeatLoanMax": 2e4,
		"repeatRrso": "297,58%; przykład 7000 zł/30 dni: koszt 840,90 zł, do spłaty 7840,90 zł",
		"conditionZero": "Brak wcześniejszej pożyczki w Oros; pożyczka co najmniej 7000 zł (pierwszy limit w kalkulatorze 7000 zł); terminowa spłata; pozytywna ocena zdolności",
		"delayConsequence": "Utrata promocyjnego rabatu; przykładowo 7000 zł/30 dni: koszt 840,90 zł, do spłaty 7840,90 zł, plus odsetki za opóźnienie, jeśli mają zastosowanie",
		"tableNote": "Darmowość nie obejmuje małych kwot: oficjalne FAQ wymaga co najmniej 7000 zł, a pierwsza pożyczka jest limitowana do 7000 zł.",
		"primarySourceUrl": "https://www.oros.pl/pozyczka",
		"regulationUrl": "https://www.oros.pl/pytania-i-odpowiedzi",
		"requirements": {
			"ageMin": 18,
			"ageMax": 78,
			"citizenship": "Obywatel Polski zamieszkały w Polsce",
			"idDocument": "Ważny dowód osobisty",
			"bankAccount": "Własny osobisty rachunek bankowy",
			"verificationMethod": "Przelew rejestracyjny 0,01 zł z własnego konta",
			"incomeDocs": "Oświadczenie o dochodach we wniosku",
			"requiresIncomeDoc": false,
			"creditworthiness": "Pełna zdolność do czynności prawnych i pozytywna ocena wniosku",
			"registries": "Ocena zdolności kredytowej i bazy informacji gospodarczej",
			"peselBlock": "PESEL nie może być zastrzeżony",
			"activeLoanLimit": "1 aktywna pożyczka jednocześnie",
			"channel": "Online",
			"hours": "Wniosek online; godziny infolinii Pn-Pt 8-20, Sb-Nd 9-17 (wg FAQ)",
			"payoutTime": "Po decyzji; godzina zależy od sesji bankowych",
			"repaymentMethod": "Przelew na rachunek / konto do spłaty",
			"earlyRepayment": "Tak, można spłacić przed terminem",
			"notes": "Darmowość wymaga kwoty co najmniej 7000 zł; to w praktyce cały limit pierwszej darmowej pożyczki",
			"sourceUrl": "https://www.oros.pl/pytania-i-odpowiedzi"
		},
		"costs": {
			"promoAmount": 7e3,
			"promoDays": 30,
			"promoCost": 0,
			"promoTotal": 7e3,
			"promoRrso": "0%",
			"promoBasis": "Formularz: 7000 zł/30 dni, koszt kredytu 0 zł",
			"afterPromoLossCost": "840.90",
			"verificationFeeNote": "0,01 zł opłata rejestracyjna",
			"standardAmount": "7000",
			"standardDays": 30,
			"standardCost": 840.9,
			"standardRrso": "297,58%; 7000 zł/30 dni, do spłaty 7840,90 zł",
			"delayOutcome": "Utrata rabatu; standardowe opłaty i maksymalne odsetki za opóźnienie",
			"sourceUrl": "https://www.oros.pl/pozyczka"
		}
	},
	{
		"id": "wonga",
		"brand": "Wonga",
		"product": "Pierwsza pożyczka krótkoterminowa",
		"offerUrl": "https://www.wonga.pl/okazje/",
		"legalLender": "Wonga.pl Sp. z o.o.",
		"operator": "Brak - serwis pożyczkodawcy",
		"model": "Pożyczkodawca bezpośredni",
		"isDirectModel": true,
		"status": "Aktywna; aktualna strona wskazuje pierwszą pożyczkę 61-dniową za 0 zł",
		"minPromoAmount": 100,
		"maxPromoAmount": 6e3,
		"promoTermLabel": "61",
		"promoTermDays": 61,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 6e3,
		"exampleTermDays": 61,
		"examplePayable": 6e3,
		"verificationFee": .1,
		"optionalServices": "Przelew weryfikacyjny 0,10 zł lub logowanie do bankowości online",
		"repeatLoanMax": 9600,
		"repeatRrso": "Ustalana indywidualnie; kolejna chwilówka ma standardowe koszty",
		"conditionZero": "Nowy klient, pierwsza pożyczka krótkoterminowa do 6000 zł na 61 dni; pozytywna weryfikacja danych i zdolności kredytowej",
		"delayConsequence": "Promocja uzależniona od spłaty zgodnej z umową; w razie opóźnienia mogą powstać opłaty i odsetki zgodnie z umową",
		"tableNote": "Potwierdzone aktualnie: 100-6000 zł / 61 dni; weryfikacja tożsamości przez bankowość lub przelew 10 gr.",
		"primarySourceUrl": "https://www.wonga.pl/okazje/",
		"regulationUrl": "https://www.wonga.pl/pomoc",
		"requirements": {
			"ageMin": 18,
			"ageMax": null,
			"citizenship": "Obywatel polski",
			"idDocument": "Ważny dowód osobisty",
			"bankAccount": "Indywidualny rachunek bankowy, którego wnioskodawca jest jedynym właścicielem",
			"verificationMethod": "Logowanie do bankowości online albo przelew 0,10 zł",
			"incomeDocs": "Brak ogólnego wymogu zaświadczenia w FAQ; decyzja po ocenie zdolności",
			"requiresIncomeDoc": false,
			"creditworthiness": "Weryfikacja danych osobowych i zdolności kredytowej",
			"registries": "BIK/rejestry - szczegółowa lista niepodana w otwartej sekcji pomocy",
			"peselBlock": "Przed wnioskiem trzeba cofnąć zastrzeżenie PESEL",
			"activeLoanLimit": null,
			"channel": "Online",
			"hours": "Rejestracja online; obsługa serwisu wg infolinii",
			"payoutTime": "Szybka wypłata po akceptacji; zależy od banku",
			"repaymentMethod": "Przelew na indywidualny rachunek wskazany w umowie",
			"earlyRepayment": "Tak, na zasadach umowy i ustawy",
			"notes": "Opłata weryfikacyjna 10 gr; źródło nie rozstrzyga, czy jest zwracana",
			"sourceUrl": "https://www.wonga.pl/pomoc"
		},
		"costs": {
			"promoAmount": 6e3,
			"promoDays": 61,
			"promoCost": 0,
			"promoTotal": 6e3,
			"promoRrso": "0%",
			"promoBasis": "Strona: koszt pierwszej pożyczki 61-dniowej zawsze 0 zł",
			"afterPromoLossCost": null,
			"verificationFeeNote": "0,10 zł przelew weryfikacyjny (alternatywnie logowanie bankowe)",
			"standardAmount": null,
			"standardDays": null,
			"standardCost": null,
			"standardRrso": "Koszt kolejnych pożyczek indywidualny",
			"delayOutcome": "Koszty i odsetki zgodne z umową po opóźnieniu",
			"sourceUrl": "https://www.wonga.pl/okazje/"
		}
	},
	{
		"id": "pozyczka-plus",
		"brand": "Pożyczka Plus",
		"product": "Pierwsza pożyczka za darmo",
		"offerUrl": "https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/",
		"legalLender": "Arena Finance Sp. z o.o. (KRS 0000617270; RIP000407)",
		"operator": "Aventus Group Sp. z o.o.",
		"model": "Pożyczkodawca + pośrednik obsługujący profil/wniosek",
		"isDirectModel": false,
		"status": "Aktywna na stronie i w regulaminie promocji",
		"minPromoAmount": 2100,
		"maxPromoAmount": 8e3,
		"promoTermLabel": "30",
		"promoTermDays": 30,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 8e3,
		"exampleTermDays": 30,
		"examplePayable": 8e3,
		"verificationFee": 0,
		"optionalServices": "Brak opłaty dodatkowej potwierdzonej na stronie; wymagane konto osobiste i weryfikacja",
		"repeatLoanMax": 2e4,
		"repeatRrso": "297,52%; przykład 8000 zł/30 dni: do spłaty 8960,91 zł",
		"conditionZero": "Pierwsza pożyczka nowego klienta, kwota objęta promocją 2100-8000 zł, 30 dni, pozytywna ocena zdolności kredytowej i terminowa spłata",
		"delayConsequence": "Promocja może zostać anulowana; pożyczka wraca do standardowych kosztów, możliwe odsetki za opóźnienie",
		"tableNote": "Widełki 2100-8000 zł/30 dni potwierdzone aktualną stroną i regulaminem.",
		"primarySourceUrl": "https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/",
		"regulationUrl": "https://admin.pozyczkaplus.pl/images/Dokumenty/Regulamin_Promocji_za_0_PLUS.pdf",
		"requirements": {
			"ageMin": 18,
			"ageMax": null,
			"citizenship": "Wymagania obywatelstwa/rezydencji należy potwierdzić w umowie; wymagane konto PL",
			"idDocument": "Dowód osobisty",
			"bankAccount": "Osobiste konto bankowe",
			"verificationMethod": "Weryfikacja danych; szczegółowa metoda zależna od procesu",
			"incomeDocs": "Dokumenty dochodowe mogą być wymagane przy określonej kwocie",
			"requiresIncomeDoc": false,
			"creditworthiness": "Pozytywna ocena zdolności kredytowej",
			"registries": "BIK i bazy informacji gospodarczej",
			"peselBlock": "PESEL - status weryfikowany; szczegóły procesu potwierdzić",
			"activeLoanLimit": null,
			"channel": "Online",
			"hours": "Wniosek online; szybka decyzja i wypłata deklarowane przez stronę",
			"payoutTime": "Jednorazowo po 30 dniach",
			"repaymentMethod": "Przelew na rachunek wskazany w umowie",
			"earlyRepayment": "Prawo wcześniejszej spłaty zgodnie z ustawą/umową",
			"notes": "Minimalna kwota darmowa to 2100 zł; 500-2000 zł jest płatne",
			"sourceUrl": "https://pozyczkaplus.pl/pytania-i-odpowiedzi/?tab=wszystkie"
		},
		"costs": {
			"promoAmount": 8e3,
			"promoDays": 30,
			"promoCost": 0,
			"promoTotal": 8e3,
			"promoRrso": "0%",
			"promoBasis": "Przykład 8000 zł/30 dni: spłata 8000 zł",
			"afterPromoLossCost": "8960.91",
			"verificationFeeNote": "0 zł - logowanie do banku (Kontomatik)",
			"standardAmount": "8000",
			"standardDays": 30,
			"standardCost": 960.91,
			"standardRrso": "297,52%; 8000 zł/30 dni, do spłaty 8960,91 zł",
			"delayOutcome": "Promocja może zostać anulowana; standardowa tabela kosztów i odsetki",
			"sourceUrl": "https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/"
		}
	},
	{
		"id": "vivigo",
		"brand": "Vivigo",
		"product": "Pierwsza pożyczka za darmo",
		"offerUrl": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo",
		"legalLender": "Soonly Finance Sp. z o.o. (KRS 0000418977)",
		"operator": "Brak - serwis pożyczkodawcy",
		"model": "Pożyczkodawca bezpośredni",
		"isDirectModel": true,
		"status": "Aktywna na stronie; przykład reprezentatywny z 01.10.2026",
		"minPromoAmount": 100,
		"maxPromoAmount": 5e3,
		"promoTermLabel": "61",
		"promoTermDays": 61,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 5e3,
		"exampleTermDays": 61,
		"examplePayable": 5e3,
		"verificationFee": .01,
		"optionalServices": "Opłata rejestracyjna: 0,01 zł zwykłym przelewem lub 1 zł przez Autopay; wg strony opłata jest zwracana",
		"repeatLoanMax": 9600,
		"repeatRrso": "297,32%; przykład 6100 zł/30 dni: koszt 732,41 zł, do spłaty 6832,41 zł (stan 01.10.2026)",
		"conditionZero": "Pierwsza pożyczka dla nowego klienta; kwota do 5000 zł; okres 61 dni; terminowa spłata; pozytywna ocena zdolności kredytowej",
		"delayConsequence": "Utrata warunków promocyjnych; koszty i odsetki naliczane zgodnie z umową",
		"tableNote": "Wnioski online można składać całodobowo; biuro obsługi klienta pracuje w wyznaczonych godzinach.",
		"primarySourceUrl": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo",
		"regulationUrl": "https://www.vivigo.pl/pozyczka/gotowkowa",
		"requirements": {
			"ageMin": 18,
			"ageMax": null,
			"citizenship": "Wymogi rezydencji należy potwierdzić w umowie",
			"idDocument": "Dowód osobisty",
			"bankAccount": "Własny rachunek bankowy",
			"verificationMethod": "Jednorazowy przelew weryfikacyjny 0,01 zł lub 1 zł przez Autopay; wg strony opłata zwracana",
			"incomeDocs": "Bez zaświadczeń; dane o dochodzie i źródle dochodu w formularzu",
			"requiresIncomeDoc": false,
			"creditworthiness": "Pozytywna ocena zdolności kredytowej",
			"registries": "BIK oraz ocena zdolności kredytowej",
			"peselBlock": "Przy zastrzeżonym PESEL weryfikacja może być niemożliwa - potwierdzić w formularzu",
			"activeLoanLimit": null,
			"channel": "Online, aplikacja, telefon",
			"hours": "Wnioski online 24/7; Obsługa: dni robocze 8-22, soboty 9-17, niedziele handlowe 10-18",
			"payoutTime": "Przykłady wskazują szybki przelew; czas indywidualny",
			"repaymentMethod": "Przelew bankowy / panel klienta",
			"earlyRepayment": "Szczegóły w umowie",
			"notes": "Pierwsza pożyczka maksymalnie 5000 zł; kolejne do 9600 zł",
			"sourceUrl": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo"
		},
		"costs": {
			"promoAmount": 5e3,
			"promoDays": 61,
			"promoCost": 0,
			"promoTotal": 5e3,
			"promoRrso": "0%",
			"promoBasis": "Przykład kalkulatora 5000 zł/61 dni: oddajesz 5000 zł",
			"afterPromoLossCost": null,
			"verificationFeeNote": "0,01 zł zwykły przelew lub 1 zł Autopay - strona podaje zwrot opłaty",
			"standardAmount": "6100",
			"standardDays": 30,
			"standardCost": 732.41,
			"standardRrso": "297,32%; 6100 zł/30 dni, do spłaty 6832,41 zł",
			"delayOutcome": "Koszty i odsetki zgodne z umową; 0% dotyczy pierwszej pożyczki i terminowej spłaty",
			"sourceUrl": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo"
		}
	},
	{
		"id": "kuki",
		"brand": "Kuki",
		"product": "Pierwsza promocyjna pożyczka",
		"offerUrl": "https://www.kuki.pl/",
		"legalLender": "Ducatos Sp. z o.o. (KRS 0000655385)",
		"operator": "Fincapital Sp. z o.o. (KRS 0000653383)",
		"model": "Pośrednik + prawny pożyczkodawca Ducatos",
		"isDirectModel": false,
		"status": "Aktywna w kalkulatorze i FAQ",
		"minPromoAmount": 7e3,
		"maxPromoAmount": 7e3,
		"promoTermLabel": "30",
		"promoTermDays": 30,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 7e3,
		"exampleTermDays": 30,
		"examplePayable": 7e3,
		"verificationFee": .01,
		"optionalServices": "Opłata rejestracyjna 0,01 zł z własnego rachunku bankowego",
		"repeatLoanMax": 2e4,
		"repeatRrso": "297,58%; przykład 7000 zł/30 dni: koszt 840,90 zł, do spłaty 7840,90 zł",
		"conditionZero": "Brak wcześniejszej pożyczki w Kuki; kwota co najmniej 7000 zł; pierwsza pożyczka max. 7000 zł; terminowa spłata; pozytywna ocena zdolności",
		"delayConsequence": "Promocja zostaje anulowana; przy 7000 zł/30 dni przykład standardowy: 840,90 zł kosztu kredytu, 7840,90 zł do spłaty, poza ewentualnymi kosztami opóźnienia",
		"tableNote": "Darmowa promocja działa tylko przy 7000 zł (próg min. 7000 zł i maks. pierwsza kwota 7000 zł). Fincapital jest pośrednikiem, nie pożyczkodawcą.",
		"primarySourceUrl": "https://www.kuki.pl/",
		"regulationUrl": "https://www.kuki.pl/docs/Regulamin_Promocji_Pierwsza_Promocyjna_Pożyczka.pdf",
		"requirements": {
			"ageMin": 18,
			"ageMax": 78,
			"citizenship": "Obywatel Polski zamieszkały w Polsce",
			"idDocument": "Ważny dowód osobisty",
			"bankAccount": "Własny osobisty rachunek bankowy",
			"verificationMethod": "Przelew rejestracyjny 0,01 zł z osobistego rachunku",
			"incomeDocs": "Oświadczenie o dochodach i zdolności kredytowej",
			"requiresIncomeDoc": false,
			"creditworthiness": "Pozytywna ocena zdolności; brak opóźnień w innych instytucjach",
			"registries": "Ocena zdolności kredytowej i weryfikacja rejestrów",
			"peselBlock": "PESEL musi umożliwiać ocenę; szczegóły potwierdzić w formularzu",
			"activeLoanLimit": "Tak - tylko jedna aktywna pożyczka w Kuki",
			"channel": "Online",
			"hours": "Rejestracja 24h; wypłata wg strony nawet 24/7, decyzja zależna od weryfikacji",
			"payoutTime": "Jednorazowo po 30 dniach",
			"repaymentMethod": "Przelew na konto spłaty wskazane w panelu",
			"earlyRepayment": "Możliwa; zasady w umowie",
			"notes": "Darmowa promocja tylko przy 7000 zł; marka obsługiwana przez pośrednika Fincapital",
			"sourceUrl": "https://www.kuki.pl/pytania-i-odpowiedzi"
		},
		"costs": {
			"promoAmount": 7e3,
			"promoDays": 30,
			"promoCost": 0,
			"promoTotal": 7e3,
			"promoRrso": "0%",
			"promoBasis": "Przykład 7000 zł/30 dni: koszt 0 zł, do spłaty 7000 zł",
			"afterPromoLossCost": "840.90",
			"verificationFeeNote": "0,01 zł opłata rejestracyjna z konta osobistego",
			"standardAmount": "7000",
			"standardDays": 30,
			"standardCost": 840.9,
			"standardRrso": "297,58%; 7000 zł/30 dni, do spłaty 7840,90 zł",
			"delayOutcome": "Promocja anulowana przy spóźnieniu; standardowy koszt 840,90 zł + możliwe koszty opóźnienia",
			"sourceUrl": "https://www.kuki.pl/"
		}
	},
	{
		"id": "finbo",
		"brand": "Finbo",
		"product": "Pierwsza promocyjna pożyczka",
		"offerUrl": "https://www.finbo.pl/",
		"legalLender": "PrimaStar Sp. z o.o. (KRS 0000655110)",
		"operator": "Fincapital Sp. z o.o. (KRS 0000653383)",
		"model": "Pośrednik + prawny pożyczkodawca PrimaStar",
		"isDirectModel": false,
		"status": "Aktywna w kalkulatorze i FAQ",
		"minPromoAmount": 7e3,
		"maxPromoAmount": 7e3,
		"promoTermLabel": "30",
		"promoTermDays": 30,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 7e3,
		"exampleTermDays": 30,
		"examplePayable": 7e3,
		"verificationFee": .01,
		"optionalServices": "Opłata rejestracyjna 0,01 zł z osobistego rachunku bankowego",
		"repeatLoanMax": 2e4,
		"repeatRrso": "297,58%; przykład 7000 zł/30 dni: koszt 840,90 zł, do spłaty 7840,90 zł",
		"conditionZero": "Brak wcześniejszej pożyczki w Finbo; kwota co najmniej 7000 zł; pierwsza pożyczka max. 7000 zł; terminowa spłata; pozytywna ocena zdolności",
		"delayConsequence": "Promocja zostaje anulowana; przy 7000 zł/30 dni przykład standardowy: koszt 840,90 zł, do spłaty 7840,90 zł, plus ewentualne koszty opóźnienia",
		"tableNote": "Darmowa promocja w praktyce tylko przy 7000 zł; Fincapital jest pośrednikiem, a pożyczkodawcą w dokumentach jest PrimaStar.",
		"primarySourceUrl": "https://www.finbo.pl/",
		"regulationUrl": "https://www.finbo.pl/docs/Regulamin_Promocji_Pierwsza_Promocyjna_Pożyczka.pdf",
		"requirements": {
			"ageMin": 18,
			"ageMax": 78,
			"citizenship": "Obywatel Polski zamieszkały w Polsce",
			"idDocument": "Ważny dowód osobisty",
			"bankAccount": "Własny osobisty rachunek bankowy",
			"verificationMethod": "Przelew rejestracyjny 0,01 zł z osobistego rachunku",
			"incomeDocs": "Oświadczenie o dochodach i zdolności kredytowej",
			"requiresIncomeDoc": false,
			"creditworthiness": "Pozytywna ocena zdolności; brak opóźnień w innych instytucjach",
			"registries": "Ocena zdolności kredytowej i weryfikacja rejestrów",
			"peselBlock": "PESEL musi umożliwiać ocenę; szczegóły potwierdzić w formularzu",
			"activeLoanLimit": "Tak - tylko jedna aktywna pożyczka w Finbo",
			"channel": "Online",
			"hours": "Wniosek i profil online; obsługa Pn-Pt 8-20, Sb-Nd 9-17",
			"payoutTime": "Wypłata nawet w 15 minut od decyzji - deklaracja serwisu",
			"repaymentMethod": "Przelew na konto wskazane w panelu",
			"earlyRepayment": "Możliwa; zasady w umowie",
			"notes": "Darmowa promocja wyłącznie przy 7000 zł; marka obsługiwana przez Fincapital",
			"sourceUrl": "https://www.finbo.pl/pytania-i-odpowiedzi"
		},
		"costs": {
			"promoAmount": 7e3,
			"promoDays": 30,
			"promoCost": 0,
			"promoTotal": 7e3,
			"promoRrso": "0%",
			"promoBasis": "Przykład 7000 zł/30 dni: koszt 0 zł, do spłaty 7000 zł",
			"afterPromoLossCost": "840.90",
			"verificationFeeNote": "0,01 zł opłata rejestracyjna z konta osobistego",
			"standardAmount": "7000",
			"standardDays": 30,
			"standardCost": 840.9,
			"standardRrso": "297,58%; 7000 zł/30 dni, do spłaty 7840,90 zł",
			"delayOutcome": "Promocja anulowana przy spóźnieniu; standardowy koszt 840,90 zł + możliwe koszty opóźnienia",
			"sourceUrl": "https://www.finbo.pl/"
		}
	},
	{
		"id": "provident-nachwile",
		"brand": "Provident naChwile",
		"product": "Pożyczka krótkoterminowa naChwile",
		"offerUrl": "https://www.provident.pl/pozyczka-krotkoterminowa",
		"legalLender": "Provident Polska S.A.",
		"operator": "Brak - serwis pożyczkodawcy",
		"model": "Pożyczkodawca bezpośredni",
		"isDirectModel": true,
		"status": "Aktywna na aktualnej stronie produktu",
		"minPromoAmount": 500,
		"maxPromoAmount": 6e3,
		"promoTermLabel": "61",
		"promoTermDays": 61,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 6e3,
		"exampleTermDays": 61,
		"examplePayable": 6e3,
		"verificationFee": 0,
		"optionalServices": "Nie stwierdzono obowiązkowego pakietu; strona wymienia dowód osobisty, rachunek bankowy oraz dokument potwierdzający dochód",
		"repeatLoanMax": null,
		"repeatRrso": null,
		"conditionZero": "Oferta dla nowych klientów; kwota 500-6000 zł; jedna rata po 61 dniach; pozytywna ocena zdolności kredytowej; pełnoletniość i polskie obywatelstwo",
		"delayConsequence": "Dodatkowe koszty za opóźnienie zgodnie z umową; bezwarunkowa darmowość dotyczy terminowej spłaty",
		"tableNote": "Aktualna strona potwierdza min. 500 zł, max. 6000 zł i 61 dni; wymagany jest dokument potwierdzający dochód.",
		"primarySourceUrl": "https://www.provident.pl/pozyczka-krotkoterminowa",
		"regulationUrl": "https://www.provident.pl/pierwsza-pozyczka-za-darmo",
		"requirements": {
			"ageMin": 18,
			"ageMax": null,
			"citizenship": "Wyłącznie obywatel Polski",
			"idDocument": "Dowód osobisty",
			"bankAccount": "Konto bankowe",
			"verificationMethod": "Weryfikacja danych i rachunku; sposób szczegółowy zależny od procesu",
			"incomeDocs": "Dokument potwierdzający dochody jest wymagany wg strony produktu",
			"requiresIncomeDoc": true,
			"creditworthiness": "Pozytywna ocena zdolności kredytowej",
			"registries": "Weryfikacja tożsamości i zdolności; szczegółowa lista rejestrów nie została potwierdzona na stronie produktu",
			"peselBlock": "PESEL i pozostałe dane identyfikacyjne muszą przejść weryfikację",
			"activeLoanLimit": null,
			"channel": "Online",
			"hours": "Wniosek online 24/7",
			"payoutTime": "Strona informuje o przelewie nawet w 15 minut od akceptacji umowy",
			"repaymentMethod": "Przelew na indywidualny numer rachunku z umowy",
			"earlyRepayment": "Możliwa zgodnie z umową i ustawą",
			"notes": "W odróżnieniu od części konkurentów wymaga dokumentu potwierdzającego dochód",
			"sourceUrl": "https://www.provident.pl/pozyczka-krotkoterminowa"
		},
		"costs": {
			"promoAmount": 6e3,
			"promoDays": 61,
			"promoCost": 0,
			"promoTotal": 6e3,
			"promoRrso": "0%",
			"promoBasis": "Strona potwierdza kwota do spłaty równa kwocie pożyczki",
			"afterPromoLossCost": null,
			"verificationFeeNote": "0 zł - logowanie do banku (usługa AIS; alternatywnie przelew 1 zł)",
			"standardAmount": null,
			"standardDays": null,
			"standardCost": null,
			"standardRrso": null,
			"delayOutcome": "Dodatkowe koszty za opóźnienie zgodnie z umową",
			"sourceUrl": "https://www.provident.pl/pozyczka-krotkoterminowa"
		}
	},
	{
		"id": "miloan",
		"brand": "MiLoan",
		"product": "Pierwsza darmowa chwilówka",
		"offerUrl": "https://miloan.pl/static/darmowe-chwilowki",
		"legalLender": "MILOAN POLSKA Sp. z o.o. (KRS 0000613477)",
		"operator": "Brak - bezpośredni kredytodawca",
		"model": "Pożyczkodawca bezpośredni",
		"isDirectModel": true,
		"status": "Aktywna na stronie poradnikowej i w dokumentach firmy",
		"minPromoAmount": null,
		"maxPromoAmount": 3e3,
		"promoTermLabel": "30",
		"promoTermDays": 30,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 3e3,
		"exampleTermDays": 30,
		"examplePayable": 3e3,
		"verificationFee": 0,
		"optionalServices": "Weryfikacja przez otwartą bankowość (Kontomatik / TransactionLink) lub przelew symboliczny",
		"repeatLoanMax": 5e3,
		"repeatRrso": null,
		"conditionZero": "Pierwsza pożyczka dla nowego klienta; max. 3000 zł; spłata w 30 dni; min. 21 lat; dowód, własny rachunek, telefon, e-mail; pozytywna zdolność",
		"delayConsequence": "Promocja może zostać anulowana nawet przy jednodniowym opóźnieniu; koszty i odsetki zgodnie z umową",
		"tableNote": "Pierwsza pożyczka do 3 000 zł na 30 dni (wiek 21-75 lat). MiLoan Card to odrębny produkt kartowy.",
		"primarySourceUrl": "https://miloan.pl/static/darmowe-chwilowki",
		"regulationUrl": "https://miloan.pl/info",
		"requirements": {
			"ageMin": 21,
			"ageMax": null,
			"citizenship": "Osoba fizyczna spełniająca wymogi kredytodawcy; rezydencja do potwierdzenia",
			"idDocument": "Dowód osobisty",
			"bankAccount": "Osobiste konto bankowe",
			"verificationMethod": "Otwarta bankowość (Kontomatik / TransactionLink) lub przelew weryfikacyjny z własnego konta",
			"incomeDocs": "Bez dokumentów dochodowych i wyciągów; dochód/źródło dochodu podawane we wniosku",
			"requiresIncomeDoc": false,
			"creditworthiness": "Pozytywna ocena zdolności kredytowej; min. wiek 21 lat",
			"registries": "BIK, ERIF, BIG InfoMonitor, KRD oraz platformy wymiany informacji pożyczkowej",
			"peselBlock": "PESEL nie może być zastrzeżony",
			"activeLoanLimit": "1 aktywna pożyczka jednocześnie",
			"channel": "Online",
			"hours": "Obsługa Pn-Pt 8:00-19:00; wniosek przez internet",
			"payoutTime": "Decyzja nawet w kilkanaście minut; przelew do 7 dni roboczych wg formularza informacyjnego",
			"repaymentMethod": "Przelew na rachunek MILOAN POLSKA / panel klienta",
			"earlyRepayment": "Możliwa; umowa ramowa i ustawa",
			"notes": "Maksymalna darmowa kwota 3000 zł; minimalny próg promocji nie został potwierdzony na stronie promocji",
			"sourceUrl": "https://miloan.pl/static/darmowe-chwilowki"
		},
		"costs": {
			"promoAmount": 3e3,
			"promoDays": 30,
			"promoCost": 0,
			"promoTotal": 3e3,
			"promoRrso": "0%",
			"promoBasis": "Strona deklaruje brak prowizji i odsetek przy terminowej spłacie",
			"afterPromoLossCost": null,
			"verificationFeeNote": "0 zł - logowanie do banku (alternatywnie przelew 0,01 zł / 1 zł)",
			"standardAmount": null,
			"standardDays": null,
			"standardCost": null,
			"standardRrso": null,
			"delayOutcome": "Po 1 dniu opóźnienia promocja może zostać anulowana; prowizja, odsetki i odsetki za opóźnienie",
			"sourceUrl": "https://miloan.pl/static/darmowe-chwilowki"
		}
	},
	{
		"id": "rodzinne-pozyczki",
		"brand": "Rodzinne Pożyczki",
		"product": "Pierwsza Pożyczka - promocja I Edycja",
		"offerUrl": "https://rodzinnepozyczki.pl/",
		"legalLender": "Rodzinne Pożyczki Sp. z o.o. (KRS 0000777494; RIP 000462)",
		"operator": "Brak - bezpośredni pożyczkodawca",
		"model": "Pożyczkodawca bezpośredni",
		"isDirectModel": true,
		"status": "Aktywna; regulamin wskazuje ważność do 31.12.2026",
		"minPromoAmount": null,
		"maxPromoAmount": 3e3,
		"promoTermLabel": "61",
		"promoTermDays": 61,
		"installments": 1,
		"promoRrso": "0%",
		"promoCost": 0,
		"exampleAmount": 3e3,
		"exampleTermDays": 61,
		"examplePayable": 3e3,
		"verificationFee": 0,
		"optionalServices": "Brak obowiązkowej usługi dodatkowej potwierdzonej na stronie",
		"repeatLoanMax": null,
		"repeatRrso": "215% dla programu stałego klienta bez opóźnień; 297% w ofercie standardowej (przykłady na stronie)",
		"conditionZero": "Pierwsza umowa z pożyczkodawcą; oferta do 3000 zł na 61 dni; pozytywna ocena zdolności kredytowej; terminowa spłata",
		"delayConsequence": "Promocja nie obowiązuje; formularz informacyjny dla 3000 zł wskazuje przykład 422,84 zł całkowitego kosztu po przekroczeniu terminu (RRSO 120%)",
		"tableNote": "Promocja I Edycji obowiązuje do 31.12.2026.",
		"primarySourceUrl": "https://rodzinnepozyczki.pl/",
		"regulationUrl": "https://rodzinnepozyczki.pl/formularz-informacyjny-regulamin/7/3000/61",
		"requirements": {
			"ageMin": 18,
			"ageMax": null,
			"citizenship": "Polski rezydent/obywatel - szczegóły do potwierdzenia w pełnym formularzu",
			"idDocument": "Dowód osobisty, dane identyfikacyjne",
			"bankAccount": "Własny rachunek bankowy",
			"verificationMethod": "Logowanie do banku (Kontomatik, 0 zł)",
			"incomeDocs": "Strona podkreśla minimum formalności, bezzaświadczeniowy charakter; może wymagać potwierdzenia dochodu",
			"requiresIncomeDoc": false,
			"creditworthiness": "Pozytywna ocena zdolności kredytowej; brak upadłości i zdolność spłaty",
			"registries": "BIK oraz ocena zdolności kredytowej",
			"peselBlock": "Wymagane dane identyfikacyjne; PESEL musi umożliwiać ocenę wniosku",
			"activeLoanLimit": null,
			"channel": "Online",
			"hours": "Kontakt: dni robocze 8-22, weekendy 8-20; decyzja deklarowana w 15 minut",
			"payoutTime": "Wypłata na konto; formularz przykładowy nie daje SLA przelewu",
			"repaymentMethod": "Przelew na rachunek wskazany w umowie",
			"earlyRepayment": "Warunki w umowie; ustawowe prawo wcześniejszej spłaty",
			"notes": "Regulamin edycji promocji podaje termin do 31.12.2026 - należy odświeżyć po tej dacie",
			"sourceUrl": "https://rodzinnepozyczki.pl/"
		},
		"costs": {
			"promoAmount": 3e3,
			"promoDays": 61,
			"promoCost": 0,
			"promoTotal": 3e3,
			"promoRrso": "0%",
			"promoBasis": "Przykład 3000 zł/61 dni: spłata 3000 zł",
			"afterPromoLossCost": "422.84",
			"verificationFeeNote": "0 zł - logowanie do banku (Kontomatik)",
			"standardAmount": "3000",
			"standardDays": 61,
			"standardCost": 422.84,
			"standardRrso": "Przykład formularza po przekroczeniu terminu: koszt 422,84 zł, łączna spłata 3422,84 zł, RRSO 120%",
			"delayOutcome": "Po utracie promo koszt przy 3000 zł w przykładzie wynosi 422,84 zł; dodatkowo odsetki za opóźnienie",
			"sourceUrl": "https://rodzinnepozyczki.pl/formularz-informacyjny-regulamin/7/3000/61"
		}
	}
];
var INTERMEDIARIES = [
	{
		"id": "modna-pozyczka",
		"name": "Modna Pożyczka",
		"type": "Pośrednik",
		"tableDeclaration": "Oferty partnerów - pierwsza pożyczka do 500 zł",
		"guaranteesOwnZero": "Nie",
		"description": "Warunki, pożyczkodawca, kwota do wypłaty i RRSO zależne od partnera; weryfikacja zwykle przelewem 0,01 zł lub przez Kontomatik.",
		"notes": "Dokładne wymogi wiekowe i dochodowe określa partner finansowy w ofercie.",
		"usageNote": "Serwis pośrednictwa - umowa i parametry ustalane są z wybranym partnerem.",
		"url": "https://modnapozyczka.pl/"
	},
	{
		"id": "onlinepozyczka-pl",
		"name": "OnlinePożyczka.pl",
		"type": "Pośrednik",
		"tableDeclaration": "Oferty partnerów - pierwsza pożyczka do 1 000 zł",
		"guaranteesOwnZero": "Nie",
		"description": "Jedna aplikacja przekazywana do wielu partnerów; finalny kredytodawca i warunki zależą od oferty partnera",
		"notes": "Szczegółowe parametry określa umowa z partnerem.",
		"usageNote": "Weryfikować konkretną umowę i pożyczkodawcę przed porównaniem",
		"url": "https://onlinepozyczka.pl/"
	},
	{
		"id": "solcredit",
		"name": "SolCredit",
		"type": "Pośrednik",
		"tableDeclaration": "Wybrane oferty 0% u partnerów pośrednika",
		"guaranteesOwnZero": "Nie",
		"description": "Zakres 1 000-30 000 zł oraz okres 91-120 dni; koszt zależy od wybranego pożyczkodawcy.",
		"notes": "Brak jednej oferty 0%",
		"usageNote": "Tylko lista partnerów / porównywarka, bez własnego RRSO",
		"url": "https://solcredit.pl/"
	},
	{
		"id": "finpug",
		"name": "Finpug",
		"type": "Pośrednik / porównywarka",
		"tableDeclaration": "Oferty 0% dostępne u wybranych partnerów",
		"guaranteesOwnZero": "Nie",
		"description": "Oferta dopasowywana automatycznie; koszty i pożyczkodawca zależą od partnera",
		"notes": "Brak jednej oferty 0%",
		"usageNote": "Serwis pośrednictwa - parametry i koszty zależą od finalnego pożyczkodawcy.",
		"url": "https://finpug.pl/"
	},
	{
		"id": "crezu",
		"name": "Crezu",
		"type": "Pośrednik",
		"tableDeclaration": "Pierwsza pożyczka 0% u wybranych partnerów",
		"guaranteesOwnZero": "Nie",
		"description": "Kwoty 100-10 000 zł na 15-60 dni; rzeczywisty zakres zależy od partnera.",
		"notes": "Brak jednej oferty 0%",
		"usageNote": "Porównywać dopiero po uzyskaniu oferty partnera",
		"url": "https://crezu.pl/"
	},
	{
		"id": "cashtero",
		"name": "Cashtero",
		"type": "Pośrednik",
		"tableDeclaration": "Oferty 0% dostępne u wybranych partnerów",
		"guaranteesOwnZero": "Nie",
		"description": "Zakres 100-10 000 zł na 61-90 dni; koszty zależne od partnera.",
		"notes": "Brak jednej oferty 0%",
		"usageNote": "Serwis pośredniczy, nie udziela jednej własnej chwilówki",
		"url": "https://cashtero.pl/"
	},
	{
		"id": "zaimoo",
		"name": "Zaimoo",
		"type": "Pośrednik / agregator",
		"tableDeclaration": "Promocje 0% dla nowych klientów u wybranych partnerów",
		"guaranteesOwnZero": "Nie",
		"description": "Do 5 000 zł na 30 dni; konkretna oferta zależy od partnera.",
		"notes": "Brak jednej oferty 0%",
		"usageNote": "Wymaga weryfikacji nazwy kredytodawcy i finalnego formularza",
		"url": "https://zaimoo.pl/"
	},
	{
		"id": "payto",
		"name": "Payto",
		"type": "Pośrednik",
		"tableDeclaration": "Wybrane promocje partnerów od RRSO 0%",
		"guaranteesOwnZero": "Nie",
		"description": "Do 80000 zł/120 mies. ogółem; produkt chwilówkowy i koszt zależą od partnera",
		"notes": "Brak gwarantowanego 0%",
		"usageNote": "Nie traktować hasła \"od 0%\" jako gwarancji darmowej chwilówki",
		"url": "https://payto.pl/"
	}
];
var EXCLUDED_ENTRIES = [
	{
		"id": "creditstar",
		"brandOrGroup": "Creditstar",
		"reason": "Nie jest chwilówką 0% całkowitego kosztu",
		"justification": "0% odsetek do terminu pierwszej raty, jednak występują prowizja i pozostałe koszty (RRSO 24,90% / 46,44%)."
	},
	{
		"id": "netcredit-halvo-cardina-axi-card",
		"brandOrGroup": "Netcredit / Halvo / Cardina / AXI-card",
		"reason": "Karty kredytowe / limity, nie klasyczna chwilówka przelewowa",
		"justification": "Bezpłatny okres lub brak kosztów przy nieużyciu limitu nie oznacza darmowej pożyczki gotówkowej; inna konstrukcja produktu."
	},
	{
		"id": "easypln",
		"brandOrGroup": "EasyPLN",
		"reason": "Promocja wycofana",
		"justification": "Aktualizacja oferty z 19.06.2026 usunęła promocję RRSO 0%; pożyczka jest płatna."
	},
	{
		"id": "ekspres-pozyczka",
		"brandOrGroup": "Ekspres Pożyczka",
		"reason": "Brak promocji 0%",
		"justification": "RRSO 297,32% dotyczy również pierwszej pożyczki."
	},
	{
		"id": "wandoo-avinto",
		"brandOrGroup": "Wandoo / Avinto",
		"reason": "Brak promocji 0%",
		"justification": "Pożyczka płatna już od pierwszej umowy (RRSO ok. 297%)."
	},
	{
		"id": "avafin-extra-portfel",
		"brandOrGroup": "AvaFin / Extra Portfel",
		"reason": "Oferta płatna od pierwszej umowy",
		"justification": "Produkty płatne z RRSO ok. 298-313%."
	},
	{
		"id": "wonga-na-raty",
		"brandOrGroup": "Wonga na Raty",
		"reason": "Produkt ratalny, nie chwilówka 0%",
		"justification": "Pożyczka ratalna z kosztami; osobno od pierwszej darmowej chwilówki Wonga."
	},
	{
		"id": "letocredit",
		"brandOrGroup": "Letocredit",
		"reason": "Nie jest bezkosztowe 0%",
		"justification": "Symboliczna stopa 0,01% zamiast RRSO 0% - poza definicją całkowicie bezkosztowej chwilówki."
	}
];
var VERIFIED_SOURCES = [
	{
		"brand": "InstaFin",
		"type": "Oferta i promocja",
		"url": "https://instafin.pl/",
		"confirms": "Kalkulator: RRSO 0% od 1100 zł; kwota do 5000 zł; opcjonalny pakiet Chroń PESEL",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "InstaFin",
		"type": "Regulamin promocji",
		"url": "https://instafin.pl/wp-content/uploads/2026/09/Regulamin-Promocji-Pierwsza-Pozyczka-Promocyjna-01.09.2026.pdf",
		"confirms": "1100-5000 zł, maks. 30 dni, nowy klient, rabat 100% prowizji i odsetek, anulowanie przy spóźnieniu",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Feniko",
		"type": "Oferta darmowej pożyczki",
		"url": "https://feniko.pl/pierwsza-pozyczka-za-darmo",
		"confirms": "Nowy klient, max 3000 zł, udokumentowany dochód, 61 dni",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Feniko",
		"type": "Regulamin promocji PDF",
		"url": "https://feniko.pl/build/documents/regulamin_promocji_masz_az_tyle.pdf",
		"confirms": "Kwota 300-3000 zł, 61 dni, pożyczka jednoratalna, pożyczkodawca i warunki uczestnictwa",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Smart Pożyczka",
		"type": "Strona pierwszej pożyczki 0%",
		"url": "https://smartpozyczka.pl/pozyczki-online/pierwsza-pozyczka-za-darmo/",
		"confirms": "Aktualizacja 14.12.2026; 2100-8000 zł; 65 dni; przykłady kosztów",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Smart Pożyczka",
		"type": "Regulamin promocji",
		"url": "https://admin.smartpozyczka.pl/images/Dokumenty/Pierwsza_Pozyczka_Za_Darmo_SMART_LTU.pdf",
		"confirms": "LTU Finance jako pożyczkodawca, Aventus jako pośrednik, warunki i ograniczenia promo",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Oros",
		"type": "Kalkulator i przykład reprezentatywny",
		"url": "https://www.oros.pl/pozyczka",
		"confirms": "7000 zł / 30 dni / RRSO 0%; osobna opłata rejestracyjna 0,01 zł; koszt standardowy 840,90 zł",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Oros",
		"type": "FAQ: warunki 0% i klient",
		"url": "https://www.oros.pl/pytania-i-odpowiedzi",
		"confirms": "Nowy klient, min. 7000 zł, terminowa spłata; wiek 18-78; wymagane dokumenty i konto; możliwość wcześniejszej spłaty",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Wonga",
		"type": "Okazje / darmowa pożyczka",
		"url": "https://www.wonga.pl/okazje/",
		"confirms": "Pierwsza pożyczka do 6000 zł na 61 dni za 0 zł",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Wonga",
		"type": "Pomoc / weryfikacja i wymogi",
		"url": "https://www.wonga.pl/pomoc",
		"confirms": "Wiek 18+, obywatelstwo PL, dowód, telefon, e-mail, własne konto; weryfikacja bankowością lub 10 gr",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Pożyczka Plus",
		"type": "Pierwsza pożyczka za darmo",
		"url": "https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/",
		"confirms": "2100-8000 zł/30 dni; 0% dla nowego klienta; przykłady kwot do spłaty",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Pożyczka Plus",
		"type": "Regulamin promocji",
		"url": "https://admin.pozyczkaplus.pl/images/Dokumenty/Regulamin_Promocji_za_0_PLUS.pdf",
		"confirms": "Arena Finance Sp. z o.o.; warunki rabatu 100%; pośrednik Aventus Group",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Pożyczka Plus",
		"type": "FAQ",
		"url": "https://pozyczkaplus.pl/pytania-i-odpowiedzi/?tab=wszystkie",
		"confirms": "Wymagania: 18+, dowód, konto osobiste, telefon, e-mail; kwoty 500-8000, darmowe 2100-8000",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Vivigo",
		"type": "Pierwsza darmowa pożyczka",
		"url": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo",
		"confirms": "5000 zł/61 dni, 0 zł kosztu, RRSO 0%",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Vivigo",
		"type": "Pożyczka gotówkowa / koszty",
		"url": "https://www.vivigo.pl/pozyczka/gotowkowa",
		"confirms": "Opłata rejestracyjna 0,01 zł lub 1 zł przez Autopay; przykład kolejnej pożyczki i RRSO",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Kuki",
		"type": "Kalkulator / przykład / dane firmy",
		"url": "https://www.kuki.pl/",
		"confirms": "Pierwsza darmowa pożyczka 7000 zł / 30 dni; koszt przy braku rabatu 840,90 zł; pożyczkodawca Ducatos",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Kuki",
		"type": "FAQ",
		"url": "https://www.kuki.pl/pytania-i-odpowiedzi",
		"confirms": "Warunek min. 7000 zł; wiek 18-78; opłata 0,01 zł; tylko jedna aktywna pożyczka",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Kuki",
		"type": "Regulamin promocji",
		"url": "https://www.kuki.pl/docs/Regulamin_Promocji_Pierwsza_Promocyjna_Pożyczka.pdf",
		"confirms": "Fincapital jako pośrednik, Ducatos jako pożyczkodawca",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Finbo",
		"type": "Kalkulator / przykład / dane firmy",
		"url": "https://www.finbo.pl/",
		"confirms": "Pierwsza pożyczka 7000 zł / 30 dni; koszt 0 przy terminowej spłacie, 840,90 zł standardowo",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Finbo",
		"type": "FAQ",
		"url": "https://www.finbo.pl/pytania-i-odpowiedzi",
		"confirms": "Min. 7000 zł do promo, wiek 18-78, 0,01 zł przelewu, jedna aktywna pożyczka",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Finbo",
		"type": "Regulamin promocji",
		"url": "https://www.finbo.pl/docs/Regulamin_Promocji_Pierwsza_Promocyjna_Pożyczka.pdf",
		"confirms": "Fincapital jako pośrednik, PrimaStar jako pożyczkodawca",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Provident naChwile",
		"type": "Strona produktu",
		"url": "https://www.provident.pl/pozyczka-krotkoterminowa",
		"confirms": "Kwota 500-6000 zł, 61 dni, 1 rata, wymagany dokument dochodu, 18+, obywatele Polski",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Provident naChwile",
		"type": "Pierwsza pożyczka za darmo",
		"url": "https://www.provident.pl/pierwsza-pozyczka-za-darmo",
		"confirms": "Nowy klient, RRSO 0%, koszt całkowity zero przy terminowej spłacie",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "MiLoan",
		"type": "Darmowe chwilówki",
		"url": "https://miloan.pl/static/darmowe-chwilowki",
		"confirms": "Max 3000 zł / 30 dni; wiek 21+; bez dokumentów dochodowych; BIK, ERIF, BIG, KRD, Credit-Check",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "MiLoan",
		"type": "Formularz informacyjny",
		"url": "https://miloan.pl/info",
		"confirms": "MILOAN POLSKA Sp. z o.o. jako kredytodawca, dane KRS i zasady wypłaty",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Rodzinne Pożyczki",
		"type": "Strona główna",
		"url": "https://rodzinnepozyczki.pl/",
		"confirms": "Do 3000 zł na 61 dni, koszt 0 zł, RRSO 0% warunkowo",
		"checkedAt": "2026-12-25"
	},
	{
		"brand": "Rodzinne Pożyczki",
		"type": "Formularz informacyjny i regulamin",
		"url": "https://rodzinnepozyczki.pl/formularz-informacyjny-regulamin/7/3000/61",
		"confirms": "I Edycja obowiązuje do 31.12.2026; Rodzinne Pożyczki jako pożyczkodawca; przykład kosztu po niedotrzymaniu terminu",
		"checkedAt": "2026-12-25"
	}
];
var METHODOLOGY_ITEMS = [
	{
		"parameter": "Maksymalna kwota 0%",
		"whyItMatters": "Ile można faktycznie pożyczyć bez kosztu",
		"howToCompare": "Porównywać wyłącznie kwotę objętą warunkami promocji, nie standardowy limit kolejnych pożyczek."
	},
	{
		"parameter": "Minimalna kwota 0%",
		"whyItMatters": "Czy promocja jest użyteczna przy małych potrzebach",
		"howToCompare": "Im niższa, tym bardziej elastyczna oferta; Kuki/Finbo/Oros wymagają praktycznie 7000 zł."
	},
	{
		"parameter": "Maksymalny okres 0%",
		"whyItMatters": "Czas na zgromadzenie środków do spłaty",
		"howToCompare": "Porównywać liczbę dni z regulaminu, nie ogólny zakres innych produktów."
	},
	{
		"parameter": "Koszt całkowity przy terminowej spłacie",
		"whyItMatters": "Podstawa definicji \"darmowej\" pożyczki",
		"howToCompare": "Wartość powinna wynosić 0 zł; osobno pokaż opłatę weryfikacyjną, jeśli występuje."
	},
	{
		"parameter": "RRSO przy spłacie terminowej",
		"whyItMatters": "Szybka kontrola kosztu oferty",
		"howToCompare": "Wymagane 0%; samo 0% odsetek nie wystarcza, jeśli jest prowizja lub inny koszt kredytu."
	},
	{
		"parameter": "Opłata rejestracyjna / weryfikacyjna",
		"whyItMatters": "Rzeczywisty wydatek na wejściu",
		"howToCompare": "Oddzielić od kosztu kredytu; wskazać czy jest zwracana."
	},
	{
		"parameter": "Konsekwencja jednodniowego opóźnienia",
		"whyItMatters": "Ryzyko utraty promocji",
		"howToCompare": "Porównywać konkretny koszt po utracie rabatu, a nie tylko standardową ofertę kolejnej pożyczki."
	},
	{
		"parameter": "Przykład reprezentatywny",
		"whyItMatters": "Pozwala porównać koszt liczbowo",
		"howToCompare": "Trzymać jedną kwotę i okres dla każdego produktu, najlepiej w osobnym scenariuszu 1000/3000/5000 zł, gdy kalkulator umożliwia."
	},
	{
		"parameter": "Wymagany wiek",
		"whyItMatters": "Zakres potencjalnych klientów",
		"howToCompare": "Szerszy przedział wiekowy daje większą dostępność oferty - porównuj dolną i górną granicę."
	},
	{
		"parameter": "Weryfikacja BIK/BIG/KRD/ERIF",
		"whyItMatters": "Wpływa na kwalifikację wnioskodawcy i dopasowanie",
		"howToCompare": "Nie oceniać \"przyznawalności\" bez danych; zapisać tylko faktyczne bazy wymienione przez pożyczkodawcę."
	},
	{
		"parameter": "Dokumenty dochodowe",
		"whyItMatters": "Wygoda i dostępność procesu",
		"howToCompare": "Odróżniać deklarację dochodu od obowiązku przedstawienia zaświadczenia/wyciągu."
	},
	{
		"parameter": "Czas decyzji i wypłaty",
		"whyItMatters": "Istotne przy pilnej potrzebie gotówki",
		"howToCompare": "Oddzielić deklarowany czas decyzji od czasu przelewu; zależy od godzin pracy banków."
	},
	{
		"parameter": "Dostępność w weekend / 24/7",
		"whyItMatters": "Użyteczność wniosku i wypłaty poza dniami roboczymi",
		"howToCompare": "Rozróżnić automatyczny formularz 24/7 od rzeczywistej decyzji i wypłaty 24/7."
	},
	{
		"parameter": "Model: bezpośredni czy pośrednik",
		"whyItMatters": "Ważne dla transparentności, porównywania marek i ryzyka wielokrotnych zapytań",
		"howToCompare": "Oros/Kuki/Finbo działają z Fincapital; Smart/Pożyczka Plus - Aventus; nie traktować agregatora jak kredytodawcy."
	},
	{
		"parameter": "Termin ważności promocji",
		"whyItMatters": "Oferta może wygasnąć i stracić aktualność",
		"howToCompare": "Sprawdzaj datę obowiązywania regulaminu - Rodzinne Pożyczki (I Edycja) obowiązuje do 31.12.2026."
	},
	{
		"parameter": "Odrębne produkty",
		"whyItMatters": "Eliminuje mylące porównania",
		"howToCompare": "Karty kredytowe, limity odnawialne, raty oraz kredyty z 0% odsetek lecz płatną prowizją nie należą do rankingu darmowych chwilówek."
	}
];
// src/data/siteConfig.ts
/**
* Centralna konfiguracja serwisu oraz dane właściciela / administratora.
* Zmień poniższe pola przed publikacją strony - aktualizują się automatycznie
* w Regulaminie, na końcu Polityki prywatności, w Polityce cookies,
* na stronie Kontakt oraz w stopce.
*/
var SITE_CONFIG = {
	brandName: "KosztPożyczek",
	domain: "https://twoja-domena.pl",
	lastUpdated: "25 grudnia 2026 r.",
	effectiveDate: "[WSTAW DATĘ OBOWIĄZYWANIA, NP. 01.01.2027]",
	owner: {
		legalName: "[WSTAW NAZWĘ FIRMY LUB IMIĘ I NAZWISKO WŁAŚCICIELA]",
		street: "[WSTAW ULICĘ I NUMER]",
		city: "[WSTAW KOD POCZTOWY I MIEJSCOWOŚĆ]",
		country: "Polska",
		nip: "[WSTAW NIP - JEŚLI DOTYCZY]",
		regon: "[WSTAW REGON / KRS - JEŚLI DOTYCZY]",
		email: "[WSTAW ADRES E-MAIL, NP. kontakt@twoja-domena.pl]",
		privacyEmail: "[WSTAW ADRES E-MAIL DO SPRAW RODO]",
		phone: "[WSTAW NUMER TELEFONU - OPCJONALNIE]",
		contactHours: "[WSTAW GODZINY KONTAKTU, NP. pn.-pt. 9:00-17:00]"
	}
};
// node_modules/lucide-react/dist/esm/shared/src/utils.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
};
// node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
// node_modules/lucide-react/dist/esm/Icon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = import_react.forwardRef(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => import_react.createElement("svg", {
	ref,
	...defaultAttributes,
	width: size,
	height: size,
	stroke: color,
	strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
	className: mergeClasses("lucide", className),
	...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
	...rest
}, [...iconNode.map(([tag, attrs]) => import_react.createElement(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
// node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = import_react.forwardRef(({ className, ...props }, ref) => import_react.createElement(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowDownRight = createLucideIcon("arrow-down-right", [["path", {
	d: "m7 7 10 10",
	key: "1fmybs"
}], ["path", {
	d: "M17 7v10H7",
	key: "6fjiku"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUpRight = createLucideIcon("arrow-up-right", [["path", {
	d: "M7 7h10v10",
	key: "1tivn9"
}], ["path", {
	d: "M7 17 17 7",
	key: "1vkiza"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Link2 = createLucideIcon("link-2", [
	["path", {
		d: "M9 17H7A5 5 0 0 1 7 7h2",
		key: "8i5ue5"
	}],
	["path", {
		d: "M15 7h2a5 5 0 1 1 0 10h-2",
		key: "1b9ql8"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "12",
		y2: "12",
		key: "1jonct"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Menu = createLucideIcon("menu", [
	["path", {
		d: "M4 5h16",
		key: "1tepv9"
	}],
	["path", {
		d: "M4 12h16",
		key: "1lakjw"
	}],
	["path", {
		d: "M4 19h16",
		key: "1djgab"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Plus = createLucideIcon("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Search = createLucideIcon("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
// node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_jsx_runtime_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	function jsxProd(type, config, maybeKey) {
		var key = null;
		void 0 !== maybeKey && (key = "" + maybeKey);
		void 0 !== config.key && (key = "" + config.key);
		if ("key" in config) {
			maybeKey = {};
			for (var propName in config) "key" !== propName && (maybeKey[propName] = config[propName]);
		} else maybeKey = config;
		config = maybeKey.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== config ? config : null,
			props: maybeKey
		};
	}
	exports.Fragment = Symbol.for("react.fragment");
	exports.jsx = jsxProd;
	exports.jsxs = jsxProd;
}));
// src/components/Header.tsx
var import_jsx_runtime = (/* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_jsx_runtime_production();
})))();
var NAV_ITEMS = [
	{
		href: "/#ranking",
		label: "Ranking",
		title: "Przejdź do zestawienia parametrów pożyczek"
	},
	{
		href: "/#faq",
		label: "FAQ",
		title: "Najczęściej zadawane pytania o pożyczki pozabankowe"
	},
	{
		href: "/regulamin",
		label: "Regulamin",
		title: "Regulamin informacyjny serwisu KosztPożyczek"
	},
	{
		href: "/polityka-prywatnosci",
		label: "Prywatność",
		title: "Polityka prywatności i informacje RODO"
	},
	{
		href: "/kontakt",
		label: "Kontakt",
		title: "Dane kontaktowe i formularz zgłoszeniowy"
	}
];
function Header({ currentPath, onNavigate }) {
	const [mobileOpen, setMobileOpen] = import_react.useState(false);
	const handleLinkClick = (e, href) => {
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
		e.preventDefault();
		setMobileOpen(false);
		onNavigate(href);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("header", {
		className: "sticky top-0 z-40 border-b border-line bg-white",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid h-1 w-full grid-cols-3",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "bg-cola" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "bg-fanta" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "bg-sprite" })
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "/",
						onClick: (e) => handleLinkClick(e, "/"),
						title: "KosztPożyczek - strona główna zestawienia",
						className: "font-display text-lg font-extrabold tracking-tight text-ink whitespace-nowrap shrink-0 hover:text-cola transition-colors",
						children: SITE_CONFIG.brandName
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("nav", {
						"aria-label": "Nawigacja główna",
						className: "hidden md:flex items-center gap-6",
						children: NAV_ITEMS.map((item) => {
							const isActive = item.href === currentPath || item.href === "/#ranking" && currentPath === "/";
							return /* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: item.href,
								title: item.title,
								onClick: (e) => handleLinkClick(e, item.href),
								className: `text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 py-1 ${isActive ? "border-cola text-ink" : "border-transparent text-ink-muted hover:text-ink hover:border-line"}`,
								children: item.label
							}, item.href);
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: "/#ranking",
							title: "Przejdź bezpośrednio do tabeli porównawczej i filtrów",
							onClick: (e) => handleLinkClick(e, "/#ranking"),
							className: "hidden sm:inline-flex items-center justify-center bg-cola px-4 py-2 text-xs font-bold text-white rounded-[2px] hover:bg-cola-dark transition-colors whitespace-nowrap shrink-0",
							children: "Porównaj oferty"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setMobileOpen((prev) => !prev),
							"aria-expanded": mobileOpen,
							"aria-controls": "mobile-nav",
							"aria-label": mobileOpen ? "Zamknij menu nawigacji" : "Otwórz menu nawigacji",
							className: "inline-flex h-10 w-10 items-center justify-center border border-line bg-white text-ink rounded-[2px] md:hidden",
							children: mobileOpen ? /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-5 w-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Menu, { className: "h-5 w-5" })
						})]
					})
				]
			}),
			mobileOpen && /* @__PURE__ */ import_jsx_runtime.jsx("nav", {
				id: "mobile-nav",
				"aria-label": "Nawigacja mobilna",
				className: "border-t border-line bg-white px-4 py-3 md:hidden",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
					className: "flex flex-col divide-y divide-line",
					children: [NAV_ITEMS.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: item.href,
						title: item.title,
						onClick: (e) => handleLinkClick(e, item.href),
						className: "block py-3 text-sm font-medium text-ink hover:text-cola",
						children: item.label
					}) }, item.href)), /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "/polityka-cookies",
						title: "Informacja o plikach cookies i braku banera zgody",
						onClick: (e) => handleLinkClick(e, "/polityka-cookies"),
						className: "block py-3 text-sm font-medium text-ink-muted hover:text-cola",
						children: "Polityka cookies"
					}) })]
				})
			})
		]
	});
}
// src/components/Footer.tsx
function Footer({ onNavigate }) {
	const handleLink = (e, href) => {
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
		e.preventDefault();
		onNavigate(href);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("footer", {
		className: "border-t border-ink bg-ink text-white",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid gap-10 md:grid-cols-12",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "md:col-span-6",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: "/",
								onClick: (e) => handleLink(e, "/"),
								title: "KosztPożyczek - powrót na stronę główną",
								className: "font-display text-xl font-extrabold tracking-tight text-white",
								children: SITE_CONFIG.brandName
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-3 max-w-lg text-sm leading-relaxed text-neutral-300",
								children: "Serwis ma wyłącznie charakter informacyjny i poglądowy. Nie udziela pożyczek, nie pośredniczy w zawieraniu umów kredytowych i nie stanowi doradztwa finansowego. Ostateczne parametry zobowiązania określa zawsze zewnętrzny pożyczkodawca."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-3 text-xs text-neutral-400",
								children: "Ostrzeżenie: zaciąganie krótkoterminowych pożyczek pozabankowych wiąże się z ryzykiem wysokich kosztów w przypadku nieterminowej spłaty."
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "md:col-span-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-xs font-bold tracking-wider text-neutral-400",
							children: "Sekcje serwisu"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
							className: "mt-3 space-y-2 text-sm",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/#ranking",
									onClick: (e) => handleLink(e, "/#ranking"),
									title: "Zestawienie parametrów pożyczek pozabankowych",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Zestawienie ofert"
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/#koszty",
									onClick: (e) => handleLink(e, "/#koszty"),
									title: "Porównanie potwierdzonych kosztów 0% i po utracie promocji",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Koszty i opóźnienia"
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/#posrednicy",
									onClick: (e) => handleLink(e, "/#posrednicy"),
									title: "Lista 8 pośredników i agregatorów",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Pośrednicy (8)"
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/#wykluczone",
									onClick: (e) => handleLink(e, "/#wykluczone"),
									title: "Lista pozycji wykluczonych z rankingu 0%",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Wykluczone (8)"
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/#metodyka",
									onClick: (e) => handleLink(e, "/#metodyka"),
									title: "Metodyka porównania i rozbieżności regulaminów",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Metodyka i źródła"
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/#faq",
									onClick: (e) => handleLink(e, "/#faq"),
									title: "Odpowiedzi na najczęstsze pytania (FAQ)",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Pytania i odpowiedzi (FAQ)"
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/#faq-marek",
									onClick: (e) => handleLink(e, "/#faq-marek"),
									title: "Osobne FAQ dla 11 firm pożyczkowych (110 pytań)",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "FAQ marek (11 firm)"
								}) })
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "md:col-span-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-xs font-bold tracking-wider text-neutral-400",
							children: "Dokumenty prawne"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
							className: "mt-3 space-y-2 text-sm",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/regulamin",
									onClick: (e) => handleLink(e, "/regulamin"),
									title: "Regulamin korzystania z serwisu informacyjnego",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Regulamin"
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/polityka-prywatnosci",
									onClick: (e) => handleLink(e, "/polityka-prywatnosci"),
									title: "Polityka prywatności i dane administratora RODO",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Polityka prywatności"
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/polityka-cookies",
									onClick: (e) => handleLink(e, "/polityka-cookies"),
									title: "Polityka cookies - brak śledzenia i banera zgody",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Polityka cookies"
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/kontakt",
									onClick: (e) => handleLink(e, "/kontakt"),
									title: "Strona kontaktowa i dane właściciela serwisu",
									className: "text-neutral-200 hover:text-white hover:underline",
									children: "Kontakt"
								}) })
							]
						})]
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mt-10 flex flex-col gap-3 border-t border-neutral-800 pt-6 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" ",
					SITE_CONFIG.brandName,
					". Aktualizacja zestawienia: ",
					SITE_CONFIG.lastUpdated
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Linki oznaczone jako \"sponsored\" są linkami partnerskimi." })]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "grid h-1 w-full grid-cols-3",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "bg-sprite" }),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "bg-fanta" }),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "bg-cola" })
			]
		})]
	});
}
// src/components/Hero.tsx
function Hero({ offersCount, intermediariesCount, excludedCount, sourcesCount, onNavigate }) {
	const handleJump = (e, href) => {
		e.preventDefault();
		onNavigate(href);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		"aria-labelledby": "hero-heading",
		className: "border-b border-line bg-paper",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col justify-center lg:col-span-7",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-xs font-medium text-ink-muted",
						children: [
							CATALOG_META.title,
							" - Polska",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "mx-2",
								"aria-hidden": "true",
								children: "·"
							}),
							"Stan danych na: ",
							CATALOG_META.dataAsOfPl
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						id: "hero-heading",
						className: "mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.1rem]",
						children: "Pierwsza pożyczka 0% - porównanie 12 chwilówek i kosztów"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg",
						children: CATALOG_META.importantNotice
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-8 flex flex-wrap items-center gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
							href: "/#ranking",
							title: "Przejdź do tabeli porównawczej 12 pierwszych pożyczek 0%",
							onClick: (e) => handleJump(e, "/#ranking"),
							className: "inline-flex items-center gap-2 bg-cola px-6 py-3 text-sm font-bold text-white rounded-[2px] hover:bg-cola-dark transition-colors whitespace-nowrap shrink-0",
							children: [
								"Przejdź do zestawienia (",
								offersCount,
								")",
								/* @__PURE__ */ import_jsx_runtime.jsx(ArrowDownRight, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: "/#koszty",
							title: "Przejdź do porównania kosztów 0% i konsekwencji opóźnień",
							onClick: (e) => handleJump(e, "/#koszty"),
							className: "inline-flex items-center border border-ink bg-white px-5 py-3 text-sm font-bold text-ink rounded-[2px] hover:bg-ink hover:text-white transition-colors whitespace-nowrap shrink-0",
							children: "Porównaj koszty"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-5 max-w-2xl text-xs leading-relaxed text-ink-muted",
						children: "Materiał informacyjny - nie stanowi doradztwa finansowego ani rekomendacji. Przyciski \"Strona pożyczki\" mogą być linkami partnerskimi (sponsored), bez dodatkowych opłat dla użytkownika."
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
				"aria-label": "Zakres zestawienia i kluczowe informacje",
				className: "flex flex-col justify-between border border-ink bg-white p-6 lg:col-span-5 rounded-[2px]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "font-display text-lg font-bold text-ink",
						children: [
							"Zakres weryfikacji (",
							CATALOG_META.dataAsOfPl,
							")"
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1.5 text-xs leading-relaxed text-ink-muted",
						children: CATALOG_META.noScoringNotice
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("dl", {
						className: "mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
								className: "text-xs text-ink-muted",
								children: "Marki w katalogu 0%"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
								className: "mt-0.5 font-mono text-2xl font-semibold text-cola tabular-nums",
								children: offersCount
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
								className: "text-xs text-ink-muted",
								children: "Pośrednicy / agregatory"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
								className: "mt-0.5 font-mono text-2xl font-semibold text-fanta-dark tabular-nums",
								children: intermediariesCount
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
								className: "text-xs text-ink-muted",
								children: "Pozycje wykluczone"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
								className: "mt-0.5 font-mono text-2xl font-semibold text-ink tabular-nums",
								children: excludedCount
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
								className: "text-xs text-ink-muted",
								children: "Sprawdzone źródła"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
								className: "mt-0.5 font-mono text-2xl font-semibold text-sprite-dark tabular-nums",
								children: sourcesCount
							})] })
						]
					})
				] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-5 border-t border-line pt-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-xs font-bold text-ink",
							children: "Najważniejsze rozbieżności w regulaminach:"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("ul", {
							className: "mt-2 space-y-1.5 text-xs leading-snug text-ink-muted",
							children: DISCREPANCIES.slice(0, 3).map((d) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("strong", {
									className: "font-semibold text-ink",
									children: [d.brand, ":"]
								}),
								" ",
								d.detail
							] }, d.brand))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: "/#metodyka",
							onClick: (e) => handleJump(e, "/#metodyka"),
							title: "Zobacz pełną listę rozbieżności i metodykę porównania",
							className: "mt-2.5 inline-block text-xs font-bold text-cola hover:underline",
							children: "Wszystkie rozbieżności i metodyka →"
						})
					]
				})]
			})]
		})
	});
}
// src/utils/catalog.ts
var DEFAULT_CATALOG_FILTERS = {
	query: "",
	model: "all",
	maxAmount: "all",
	term: "all",
	fee: "all",
	onlyNoIncomeDoc: false
};
function filterOffers(offers, filters) {
	const q = filters.query.trim().toLowerCase();
	return offers.filter((offer) => {
		if (q) {
			if (![
				offer.brand,
				offer.product,
				offer.legalLender,
				offer.operator,
				offer.model,
				offer.tableNote ?? ""
			].join(" ").toLowerCase().includes(q)) return false;
		}
		if (filters.model === "direct" && !offer.isDirectModel) return false;
		if (filters.model === "intermediary" && offer.isDirectModel) return false;
		if (filters.maxAmount === "upTo3000" && (offer.maxPromoAmount === null || offer.maxPromoAmount > 3e3)) return false;
		if (filters.maxAmount === "upTo5000" && (offer.maxPromoAmount === null || offer.maxPromoAmount > 5e3)) return false;
		if (filters.maxAmount === "upTo6000" && (offer.maxPromoAmount === null || offer.maxPromoAmount > 6e3)) return false;
		if (filters.maxAmount === "over6000" && (offer.maxPromoAmount === null || offer.maxPromoAmount <= 6e3)) return false;
		if (filters.term === "30" && offer.promoTermDays !== 30) return false;
		if (filters.term === "61" && offer.promoTermDays !== 61) return false;
		if (filters.term === "65" && offer.promoTermDays !== 65) return false;
		if (filters.fee === "zeroBankLogin" && offer.verificationFee !== 0) return false;
		if (filters.fee === "paidTransfer" && (offer.verificationFee === null || offer.verificationFee <= 0)) return false;
		if (filters.onlyNoIncomeDoc && offer.requirements.requiresIncomeDoc) return false;
		return true;
	});
}
function sortOffers(offers, sortBy) {
	const copy = [...offers];
	copy.sort((a, b) => {
		switch (sortBy) {
			case "nameAsc": return a.brand.localeCompare(b.brand, "pl");
			case "maxDesc": return (b.maxPromoAmount ?? -1) - (a.maxPromoAmount ?? -1) || a.brand.localeCompare(b.brand, "pl");
			case "minAsc":
				if (a.minPromoAmount === null && b.minPromoAmount === null) return a.brand.localeCompare(b.brand, "pl");
				if (a.minPromoAmount === null) return 1;
				if (b.minPromoAmount === null) return -1;
				return a.minPromoAmount - b.minPromoAmount || a.brand.localeCompare(b.brand, "pl");
			case "termDesc": return (b.promoTermDays ?? -1) - (a.promoTermDays ?? -1) || a.brand.localeCompare(b.brand, "pl");
			case "repeatDesc":
				if (a.repeatLoanMax === null && b.repeatLoanMax === null) return a.brand.localeCompare(b.brand, "pl");
				if (a.repeatLoanMax === null) return 1;
				if (b.repeatLoanMax === null) return -1;
				return b.repeatLoanMax - a.repeatLoanMax || a.brand.localeCompare(b.brand, "pl");
			case "feeAsc":
				if (a.verificationFee === null && b.verificationFee === null) return a.brand.localeCompare(b.brand, "pl");
				if (a.verificationFee === null) return 1;
				if (b.verificationFee === null) return -1;
				return a.verificationFee - b.verificationFee || a.brand.localeCompare(b.brand, "pl");
			default: return 0;
		}
	});
	return copy;
}
function formatPlnOrEmpty(amount, decimals = 0) {
	if (amount === null) return "";
	const [intPart, fracPart] = (decimals > 0 ? amount.toFixed(decimals).replace(".", ",") : String(Math.round(amount))).split(",");
	const spaced = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
	return fracPart !== void 0 ? `${spaced},${fracPart} zł` : `${spaced} zł`;
}
function formatPromoRange(min, max) {
	if (min !== null && max !== null && min === max) return `tylko ${formatPlnOrEmpty(max)}`;
	if (min !== null && max !== null) return `${Math.round(min).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")}-${Math.round(max).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} zł`;
	if (max !== null) return `do ${formatPlnOrEmpty(max)}`;
	return "";
}
function formatAgeBounds(min, max) {
	if (min !== null && max !== null) return `${min}-${max} lat`;
	if (min !== null) return `od ${min} lat`;
	if (max !== null) return `do ${max} lat`;
	return "";
}
function formatVerificationFee(fee) {
	if (fee === null) return "";
	if (fee === 0) return "0 zł";
	return formatPlnOrEmpty(fee, 2);
}
function formatTermDisplay(offer) {
	if (offer.promoTermLabel.toLowerCase().startsWith("do ")) return `do ${offer.promoTermDays} dni`;
	return offer.promoTermDays !== null ? `${offer.promoTermDays} dni` : offer.promoTermLabel;
}
function getBrandInitials(brand) {
	const words = brand.replace(/[^A-Za-zÀ-ž0-9\s]/g, " ").trim().split(/\s+/);
	if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
	return brand.slice(0, 2).toUpperCase();
}
function parseFaqHash(hash) {
	if (!hash) return null;
	const cleaned = hash.replace(/^#/, "").trim();
	if (!cleaned.startsWith("faq-")) return null;
	return cleaned;
}
function resolveBrandFaqTarget(hash, offerIds) {
	const id = parseFaqHash(hash);
	if (!id) return {
		brandOfferId: null,
		questionId: null
	};
	if (id.startsWith("faq-marka-")) {
		const slug = id.slice(10);
		for (const offerId of offerIds) if (slug === offerId) return {
			brandOfferId: offerId,
			questionId: null
		};
	}
	for (const offerId of offerIds) {
		const prefix = `faq-${offerId}-`;
		if (id.startsWith(prefix)) return {
			brandOfferId: offerId,
			questionId: id
		};
	}
	return {
		brandOfferId: null,
		questionId: id
	};
}
function normalizePathname(pathname) {
	const clean = pathname.replace(/\/+$/, "");
	return clean === "" ? "/" : clean;
}
// src/data/brandFaqs.ts
/**
* Osobne FAQ dla 11 marek z dokumentu z dnia 25.12.2026 (11 × 10 = 110 pytań i odpowiedzi).
* Każde pytanie ma stabilny identyfikator kotwicy #faq-<offerId>-<numer>,
* renderowane jest jako nagłówek H3 (z opcjonalnymi podsekcjami H4).
*/
var BRAND_FAQS = [
	{
		offerId: "vivigo",
		brand: "Vivigo",
		subtitle: "Profil klienta, aplikacja, przelew, kontakt i pierwsza pożyczka 0%",
		quickFacts: "Pierwsza pożyczka: do 5 000 zł na 61 dni z RRSO 0% według bieżącej oferty online. Operator marki: Soonly Finance sp. z o.o. Dane do wpłaty należy dobierać na oficjalnej stronie według banku i tytułu płatności.",
		importantNote: "Vivigo ostrzega, że numery 660 600 700 i 22 206 21 21 służą do odbierania połączeń - firma nie kontaktuje się z klientami z tych numerów. Nie podawaj kodów SMS ani danych logowania osobom dzwoniącym.",
		contact: {
			phone: "660 600 700",
			email: "kontakt@vivigo.pl",
			hours: "Pn-Pt 8:00-22:00, sob. 9:00-17:00, ndz. handlowe 10:00-18:00"
		},
		items: [
			{
				id: "faq-vivigo-1",
				question: "Jak zalogować się do Vivigo?",
				answer: "Wejdź na oficjalną stronę Vivigo i wybierz \"Zaloguj się\". Oficjalny kontakt prowadzi do panelu klienta. Loguj się wyłącznie przez domenę vivigo.pl lub oficjalny adres panelu, a nie przez link z przypadkowego SMS-a czy reklamy."
			},
			{
				id: "faq-vivigo-2",
				question: "Nie mogę zalogować się do profilu Vivigo - co zrobić?",
				answer: "Sprawdź, czy wpisujesz dane przypisane do rejestracji i czy korzystasz z właściwego numeru telefonu lub adresu e-mail. Użyj opcji odzyskiwania dostępu widocznej w panelu. Jeśli problem nie ustępuje, skontaktuj się z obsługą pod numerem 660 600 700 lub przez kontakt@vivigo.pl."
			},
			{
				id: "faq-vivigo-3",
				question: "Jaki jest kontakt telefoniczny do Vivigo?",
				answer: "Na oficjalnej stronie kontaktowej podany jest numer 660 600 700. Obsługa pracuje standardowo w dni powszednie 8:00-22:00, w soboty 9:00-17:00, a w niedziele handlowe 10:00-18:00. Godziny mogą się zmieniać w święta."
			},
			{
				id: "faq-vivigo-4",
				question: "Jaki jest adres e-mail Vivigo?",
				answer: "Oficjalny adres obsługi klienta to kontakt@vivigo.pl. Firma ostrzega przed podszywaniem się pod jej pracowników i wskazuje, że oficjalna korespondencja powinna pochodzić z domeny vivigo.pl. Sprawdź pełny adres nadawcy, nie tylko wyświetlaną nazwę."
			},
			{
				id: "faq-vivigo-5",
				question: "Gdzie znaleźć dane do przelewu dla Vivigo?",
				answer: "Wejdź na stronę Kontakt i wybierz bank, w którym masz konto. Serwis pokazuje rachunek oraz właściwy tytuł przelewu dla rejestracji lub spłaty. Przed wysłaniem pieniędzy porównaj dane z profilem klienta i umową - nie korzystaj z numeru rachunku podanego przez nieznanego rozmówcę."
			},
			{
				id: "faq-vivigo-6",
				question: "Czy Vivigo ma aplikację mobilną?",
				answer: "Tak. Oficjalna aplikacja Vivigo jest dostępna na Androida i iOS. Z jej poziomu można korzystać z profilu klienta i składać wniosek. Pobieraj aplikację wyłącznie z Google Play lub App Store, po sprawdzeniu wydawcy."
			},
			{
				id: "faq-vivigo-7",
				question: "Czy Vivigo działa w weekend i w nocy?",
				answer: "Wniosek online można rozpocząć poza standardowymi godzinami pracy biura. Nie oznacza to jednak gwarancji decyzji i wpływu środków o każdej porze. Ostateczny czas zależy m.in. od weryfikacji i obsługi przelewów przez bank odbiorcy."
			},
			{
				id: "faq-vivigo-8",
				question: "Do jakiej kwoty można dostać pierwszą darmową pożyczkę w Vivigo?",
				answer: "Bieżąca strona oferty promuje pierwszą pożyczkę do 5 000 zł na 61 dni z RRSO 0%. Sprawdź aktualny suwak i podsumowanie przed zaakceptowaniem umowy - limit dostępny dla konkretnego wniosku może zależeć od oceny klienta."
			},
			{
				id: "faq-vivigo-9",
				question: "Czy darmowa pożyczka Vivigo naprawdę nic nie kosztuje?",
				answer: "W przykładzie promocyjnym 0% kwota do spłaty jest równa kwocie wypłaconej, bez odsetek i prowizji. Warunkiem utrzymania promocji jest terminowa spłata zgodnie z umową. Przed podpisaniem sprawdź, czy Twoja indywidualna propozycja rzeczywiście pokazuje RRSO 0% i koszt całkowity 0 zł."
			},
			{
				id: "faq-vivigo-10",
				question: "Co zrobić, gdy nie mogę spłacić Vivigo w terminie?",
				answer: "Nie czekaj do dnia po terminie. Skontaktuj się z Vivigo oficjalnym kanałem, opisz sytuację i zapytaj o dostępne rozwiązania. Nie zakładaj, że termin można automatycznie przesunąć lub że refinansowanie będzie dostępne - decydują umowa i indywidualna oferta."
			}
		],
		sources: [
			{
				label: "Kontakt i dane do przelewu",
				url: "https://www.vivigo.pl/kontakt"
			},
			{
				label: "Pierwsza pożyczka 0%",
				url: "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo"
			},
			{
				label: "Aplikacja i obsługa",
				url: "https://www.vivigo.pl/moje-finanse/wygodna-pozyczka"
			},
			{
				label: "Pożyczka online 24h",
				url: "https://www.vivigo.pl/pozyczka/szybkie-pozyczki-online"
			}
		]
	},
	{
		offerId: "kuki",
		brand: "Kuki",
		subtitle: "Logowanie, darmowa promocja, kontakt, spłata i windykacja",
		quickFacts: "Kuki prowadzi serwis obsługiwany przez Fincapital sp. z o.o. Darmowa pierwsza pożyczka jest dostępna dla nowego klienta, który pożyczy co najmniej 7 000 zł i spłaci zobowiązanie terminowo. Maksymalna pierwsza kwota na stronie FAQ to 7 000 zł.",
		importantNote: "W Kuki promocja 0% nie obejmuje niższych progów kwotowych - oficjalne FAQ wymaga kwoty co najmniej 7 000 zł. Przed akceptacją sprawdź całkowity koszt w swojej propozycji.",
		contact: {
			phone: "22 349 94 10",
			email: "info@kuki.pl",
			hours: "Pn-Pt 8:00-20:00, sob.-ndz. 9:00-17:00",
			collections: "22 349 94 12 · windykacja@kuki.pl (Pn-Pt 8:00-18:00, sob. 9:00-17:00)"
		},
		items: [
			{
				id: "faq-kuki-1",
				question: "Jak zalogować się do Kuki?",
				answer: "Wejdź na kuki.pl i wybierz \"Zaloguj\". Korzystaj z profilu utworzonego podczas rejestracji. Jeśli trafiasz na stronę o ciastkach, kawiarni lub podobnej nazwie, sprawdź adres - właściwy serwis pożyczkowy działa pod domeną kuki.pl."
			},
			{
				id: "faq-kuki-2",
				question: "Jakie są warunki darmowej pożyczki w Kuki?",
				answer: "Według aktualnego FAQ darmowa pierwsza pożyczka jest dla osoby, która nie ma jeszcze pożyczki w Kuki, zaciągnie ją na co najmniej 7 000 zł i spłaci w terminie. Oznacza to, że promocja obejmuje kwotę 7 000 zł, a nie niższe kwoty."
			},
			{
				id: "faq-kuki-3",
				question: "Ile można pożyczyć w Kuki i na jak długo?",
				answer: "Oficjalne FAQ wskazuje maksymalną pierwszą pożyczkę 7 000 zł. Standardowy produkt to krótkoterminowa chwilówka, a dokładny termin spłaty i koszt powinny być widoczne w kalkulatorze oraz umowie konkretnego wniosku. Nie przenoś warunków promocji na kolejne pożyczki."
			},
			{
				id: "faq-kuki-4",
				question: "Jaki jest telefon i e-mail do Kuki?",
				answer: "Biuro Obsługi Klienta: 22 349 94 10, info@kuki.pl. Godziny: poniedziałek-piątek 8:00-20:00, sobota-niedziela 9:00-17:00. Aktualne dane są publikowane na stronie Kontakt."
			},
			{
				id: "faq-kuki-5",
				question: "Jaki jest kontakt do windykacji Kuki?",
				answer: "Oficjalna strona podaje osobny Dział Windykacji: 22 349 94 12 oraz windykacja@kuki.pl. Godziny: poniedziałek-piątek 8:00-18:00 i sobota 9:00-17:00. Jeżeli przewidujesz problem ze spłatą, zgłoś go możliwie wcześnie."
			},
			{
				id: "faq-kuki-6",
				question: "Gdzie znaleźć numer konta do spłaty Kuki?",
				answer: "Na stronie Kontakt wybierz bank, a do przelewu użyj właściwego rachunku i tytułu z numerem pożyczki. Numer identyfikacyjny znajdziesz po zalogowaniu do Profilu Klienta. Nie kopiuj danych z forów ani ze starych artykułów."
			},
			{
				id: "faq-kuki-7",
				question: "Czy Kuki podejmuje decyzje i wypłaca pieniądze 24/7?",
				answer: "Kuki informuje, że dzięki Autopay i Kontomatik dla większości banków decyzje i wypłaty mogą działać całodobowo, także w weekendy i święta. To nie jest gwarancja przelewu natychmiastowego dla każdego banku ani całodobowej pracy konsultantów."
			},
			{
				id: "faq-kuki-8",
				question: "Czy można mieć dwie aktywne pożyczki w Kuki?",
				answer: "FAQ Kuki wskazuje, że jednocześnie można mieć tylko jedną aktywną pożyczkę w tym serwisie. O kolejną można ubiegać się po spłacie poprzedniej; nowa decyzja nadal zależy od oceny kredytowej."
			},
			{
				id: "faq-kuki-9",
				question: "Czy posiadanie kredytu w innym banku wyklucza Kuki?",
				answer: "Samo posiadanie innego kredytu nie jest według FAQ automatyczną przeszkodą, jeśli nie ma opóźnień w spłacie. Kuki nadal ocenia zdolność kredytową i historię zobowiązań - aktywny kredyt może wpływać na decyzję."
			},
			{
				id: "faq-kuki-10",
				question: "Co zrobić, gdy mam zaległość w Kuki?",
				answer: "Skontaktuj się z Działem Windykacji pod numerem 22 349 94 12 lub adresem windykacja@kuki.pl. Zapytaj o saldo i możliwy sposób uregulowania zadłużenia. Refinansowanie ani zmiana terminu nie są automatycznym prawem - sprawdź warunki umowy i każdą nową propozycję."
			}
		],
		sources: [
			{
				label: "Kontakt, windykacja i rachunki",
				url: "https://www.kuki.pl/kontakt"
			},
			{
				label: "Oficjalne FAQ",
				url: "https://www.kuki.pl/pytania-i-odpowiedzi"
			},
			{
				label: "Jak spłacić pożyczkę",
				url: "https://www.kuki.pl/pozyczka/jak-splacic"
			}
		]
	},
	{
		offerId: "wonga",
		brand: "Wonga",
		subtitle: "Pierwsza pożyczka 0%, infolinia, konto, aplikacja i pożyczki na raty",
		quickFacts: "Wonga oferuje nowym klientom pierwszą pożyczkę krótkoterminową do 6 000 zł na 61 dni z kosztem 0 zł. Osobnym produktem jest Wonga Limit - odnawialny limit obsługiwany w aplikacji, z innymi zasadami i kosztami.",
		importantNote: "Numery do obsługi pożyczek i do Wonga Limit są różne. Nie myl chwilówki na 61 dni z limitem odnawialnym ani z pożyczką ratalną.",
		contact: {
			phone: "22 388 88 88 / 660 168 100",
			email: "kontakt@wonga.pl",
			hours: "Pn-Pt 8:00-20:00, sob. 9:00-17:00 (poza dniami wolnymi)"
		},
		items: [
			{
				id: "faq-wonga-1",
				question: "Jak zalogować się do Wonga?",
				answer: "Wejdź na oficjalne wonga.pl i wybierz logowanie do konta. Kolejne wnioski o pożyczkę można składać z poziomu konta klienta. Nie korzystaj z linków do logowania otrzymanych od nieznanych osób."
			},
			{
				id: "faq-wonga-2",
				question: "Jaki jest numer telefonu do Wonga?",
				answer: "W sprawach pożyczek Wonga podaje numery 22 388 88 88 oraz 660 168 100, a także adres kontakt@wonga.pl. Obsługa pracuje poniedziałek-piątek 8:00-20:00 i soboty 9:00-17:00, z wyjątkiem dni ustawowo wolnych od pracy."
			},
			{
				id: "faq-wonga-3",
				question: "Jaki numer ma Wonga Limit i aplikacja?",
				answer: "W sprawach limitu odnawialnego i aplikacji Wonga wskazuje oddzielny numer 788 000 038 oraz adres kontakt@wongapay.pl. To inna linia niż obsługa tradycyjnej pożyczki krótkoterminowej."
			},
			{
				id: "faq-wonga-4",
				question: "Czy pierwsza pożyczka w Wonga jest darmowa?",
				answer: "Oficjalna strona promocji wskazuje koszt 0 zł dla pierwszej pożyczki krótkoterminowej na 61 dni, w kwocie od 100 do 6 000 zł. Warunki dotyczą nowego klienta i konkretnej oferty krótkoterminowej, a nie wszystkich produktów Wonga."
			},
			{
				id: "faq-wonga-5",
				question: "Czy kolejna pożyczka w Wonga też jest darmowa?",
				answer: "Nie należy tego zakładać. Wonga podaje, że koszt kolejnych ofert jest ustalany indywidualnie, a standardowa kolejna pożyczka krótkoterminowa może mieć prowizję i odsetki. Przed akceptacją porównaj kwotę wypłaty z całkowitą kwotą do spłaty."
			},
			{
				id: "faq-wonga-6",
				question: "Dlaczego Wonga proponuje mi dwie pożyczki?",
				answer: "Wonga wyjaśnia, że w niektórych ofertach prowizję można opłacić z własnych środków albo sfinansować oddzielną pożyczką na kwotę prowizji. Jeśli widzisz dwa zobowiązania, sprawdź, czy jedno nie służy wyłącznie pokryciu prowizji i jaka będzie łączna kwota do spłaty."
			},
			{
				id: "faq-wonga-7",
				question: "Czym różni się Wonga Limit od chwilówki?",
				answer: "Chwilówka to pożyczka krótkoterminowa z określonym terminem zwrotu. Wonga Limit jest odnawialnym limitem powiązanym z aplikacją i kartą płatniczą; korzystanie z wykorzystanej kwoty może generować prowizje i odsetki. Warunki Limit trzeba czytać osobno."
			},
			{
				id: "faq-wonga-8",
				question: "Czy Wonga wypłaca pieniądze tego samego dnia?",
				answer: "Wonga informuje o decyzji w kilka minut, ale czas wpływu pieniędzy zależy od dostępności przelewów natychmiastowych w banku klienta. Szybka decyzja nie jest równoznaczna z gwarancją, że środki pojawią się w każdej instytucji w kilka minut."
			},
			{
				id: "faq-wonga-9",
				question: "Jak spłacić pożyczkę Wonga?",
				answer: "Zaloguj się na konto i sprawdź aktualną kwotę, termin oraz dane do płatności. Przelew wykonaj dokładnie według instrukcji z profilu lub umowy, podając identyfikator zobowiązania. Zachowaj potwierdzenie płatności do czasu zaksięgowania."
			},
			{
				id: "faq-wonga-10",
				question: "Gdzie sprawdzić opinie o Wonga i jak je oceniać?",
				answer: "Porównuj opinie z kilku niezależnych źródeł i sprawdzaj, czy dotyczą chwilówki, pożyczki ratalnej czy Wonga Limit. Najbardziej użyteczne są komentarze opisujące całkowity koszt, obsługę reklamacji i sposób rozliczenia spłaty, a nie same oceny gwiazdkowe."
			}
		],
		sources: [
			{
				label: "Kontakt Wonga",
				url: "https://www.wonga.pl/kontakt/"
			},
			{
				label: "Darmowa pierwsza pożyczka",
				url: "https://www.wonga.pl/okazje/"
			},
			{
				label: "Pożyczki na raty",
				url: "https://www.wonga.pl/na-raty"
			},
			{
				label: "Produkty i Wonga Limit",
				url: "https://www.wonga.pl/dostepnosc"
			}
		]
	},
	{
		offerId: "pozyczka-plus",
		brand: "Pożyczka Plus",
		subtitle: "Pośrednik, promocja 0%, decyzja, przelew, refinansowanie i kontakt",
		quickFacts: "Pożyczka Plus jest serwisem pośrednictwa kredytowego prowadzonym przez Aventus Group sp. z o.o. Umowę zawiera się z pożyczkodawcą wskazanym w propozycji/umowie. Pierwsza oferta promocyjna 0% obejmuje kwoty 2 100-8 000 zł na 30 dni.",
		importantNote: "Pożyczka Plus nie jest nazwą jednego bezpośredniego kredytodawcy. Przed akceptacją sprawdź nazwę pożyczkodawcy na umowie. Jeśli po ocenie otrzymasz kwotę niższą niż 2 100 zł, oferta może być już płatna.",
		contact: {
			phone: "85 871 00 52",
			email: "info@pozyczkaplus.pl",
			hours: "Pn-Pt 8:00-20:00, sob. 8:00-18:00"
		},
		items: [
			{
				id: "faq-pozyczka-plus-1",
				question: "Co to za firma Pożyczka Plus - bank czy firma pożyczkowa?",
				answer: "Pożyczka Plus to serwis pośrednictwa kredytowego prowadzony przez Aventus Group sp. z o.o. Serwis współpracuje z pożyczkodawcami, m.in. Tusumi sp. z o.o. i Arena Finance sp. z o.o. Faktycznego kredytodawcę znajdziesz w formularzu informacyjnym i umowie."
			},
			{
				id: "faq-pozyczka-plus-2",
				question: "Jak zalogować się do Pożyczka Plus?",
				answer: "Na oficjalnej stronie wybierz \"Zaloguj\" lub \"Profil Klienta\". W profilu sprawdzisz status wniosku, szczegóły pożyczki, termin płatności, dokumenty i - jeśli została udostępniona - ofertę refinansowania."
			},
			{
				id: "faq-pozyczka-plus-3",
				question: "Na czym polega darmowa pożyczka Pożyczka Plus?",
				answer: "Aktualna strona oferty pokazuje pierwszą pożyczkę 2 100-8 000 zł na 30 dni z RRSO 0% dla nowych klientów. Kwoty poniżej 2 100 zł są opisane jako płatne, a kolejne pożyczki mogą być droższe. Ostateczne warunki zależą od pożyczkodawcy i umowy."
			},
			{
				id: "faq-pozyczka-plus-4",
				question: "Dlaczego zaproponowano mi kwotę poniżej 2 100 zł?",
				answer: "Pośrednik przekazuje wniosek do pożyczkodawcy, który ocenia zdolność kredytową. Oficjalne FAQ ostrzega, że klient może otrzymać propozycję niższą od wnioskowanej; jeśli kwota spadnie poniżej 2 100 zł, nie obejmuje jej promocja 0%. Nie akceptuj propozycji, zanim nie sprawdzisz kosztu całkowitego."
			},
			{
				id: "faq-pozyczka-plus-5",
				question: "Jaki jest kontakt do Pożyczka Plus?",
				answer: "Biuro Obsługi Klienta: 85 871 00 52, adres info@pozyczkaplus.pl. Opublikowane godziny to poniedziałek-piątek 8:00-20:00 oraz sobota 8:00-18:00. Dane i ewentualne zmiany świąteczne sprawdzisz na stronie Kontakt."
			},
			{
				id: "faq-pozyczka-plus-6",
				question: "Ile czeka się na decyzję i wypłatę w Pożyczka Plus?",
				answer: "Wniosek może być rozpatrywany przez pożyczkodawców 24/7, ale czas wpływu przelewu zależy od banku. Według FAQ pieniądze mogą zostać przekazane kilka minut po decyzji; jeśli odbierasz je w innym banku niż PKO BP, zwykle trzeba uwzględnić najbliższą sesję międzybankową."
			},
			{
				id: "faq-pozyczka-plus-7",
				question: "Gdzie znaleźć dane do spłaty Pożyczka Plus?",
				answer: "Dane do wpłaty są dostępne po zalogowaniu w Profilu Klienta i na stronie Prosta spłata. W przypadku przelewu tradycyjnego serwis wskazuje Aventus Group sp. z o.o. jako odbiorcę, ale zawsze użyj aktualnego tytułu płatności i identyfikatora z profilu lub umowy."
			},
			{
				id: "faq-pozyczka-plus-8",
				question: "Czy Pożyczka Plus oferuje refinansowanie?",
				answer: "Refinansowanie może pojawić się w Profilu Klienta, jeśli odpowiedni pożyczkodawca przygotuje taką propozycję. Wymaga złożenia wniosku i akceptacji warunków nowego finansowania. Nie jest automatycznym przedłużeniem terminu ani gwarantowaną usługą."
			},
			{
				id: "faq-pozyczka-plus-9",
				question: "Co zrobić, gdy nie mam pieniędzy na spłatę Pożyczka Plus?",
				answer: "Skontaktuj się z obsługą przed terminem płatności i sprawdź w profilu, czy widzisz ofertę refinansowania. Ustal, kto jest wierzycielem, jaka jest bieżąca kwota zadłużenia i jakie koszty mogą powstać po terminie. Nie ignoruj SMS-ów ani wezwań."
			},
			{
				id: "faq-pozyczka-plus-10",
				question: "Jak sprawdzić, czy oferta Pożyczka Plus jest naprawdę darmowa?",
				answer: "W formularzu informacyjnym i umowie sprawdź RRSO, prowizję, odsetki, całkowity koszt oraz całkowitą kwotę do zapłaty. Dla oferty promocyjnej kwota do zapłaty powinna być równa kwocie wypłaconej, jeśli spełniasz wszystkie warunki promocji i spłacisz w terminie."
			}
		],
		sources: [
			{
				label: "Kontakt i dane operatora",
				url: "https://pozyczkaplus.pl/kontakt/"
			},
			{
				label: "Oficjalne FAQ",
				url: "https://pozyczkaplus.pl/pytania-i-odpowiedzi/?tab=wszystkie"
			},
			{
				label: "Pierwsza pożyczka za darmo",
				url: "https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/"
			},
			{
				label: "Jak pożyczać",
				url: "https://pozyczkaplus.pl/jak-to-dziala/jak-pozyczac/"
			},
			{
				label: "Prosta spłata",
				url: "https://pozyczkaplus.pl/jak-to-dziala/prosta-splata/"
			}
		]
	},
	{
		offerId: "finbo",
		brand: "Finbo",
		subtitle: "Logowanie, promocja 7 000 zł, kontakt, dane do spłaty i windykacja",
		quickFacts: "Finbo działa pod marką Fincapital sp. z o.o. Darmowa pierwsza pożyczka jest warunkowana brakiem wcześniejszej pożyczki w Finbo, kwotą co najmniej 7 000 zł i terminową spłatą. Oficjalne FAQ podaje wiek 18-78 lat.",
		importantNote: "Finbo i Kuki mają tego samego operatora Fincapital, ale są osobnymi serwisami. Konto w jednym serwisie i regulamin promocji nie muszą przenosić się na drugi.",
		contact: {
			phone: "22 266 81 70",
			email: "info@finbo.pl",
			hours: "Pn-Pt 8:00-20:00, sob.-ndz. 9:00-17:00",
			collections: "22 266 81 71 · windykacja@finbo.pl (Pn-Pt 8:00-18:00, sob. 9:00-17:00)"
		},
		items: [
			{
				id: "faq-finbo-1",
				question: "Jak zalogować się do Finbo?",
				answer: "Wejdź na finbo.pl i wybierz \"Zaloguj\". Zaloguj się danymi utworzonymi podczas rejestracji. Numer pożyczki i dokumenty znajdziesz w Profilu Klienta; używaj tylko oficjalnej domeny."
			},
			{
				id: "faq-finbo-2",
				question: "Jakie warunki trzeba spełnić, żeby dostać darmową pożyczkę w Finbo?",
				answer: "Oficjalne FAQ wymienia trzy warunki: nie mieć jeszcze pożyczki w Finbo, otrzymać pożyczkę w wysokości co najmniej 7 000 zł oraz spłacić ją w terminie. Jeżeli zaproponowana kwota będzie mniejsza, sprawdź warunki cenowe w formularzu umowy."
			},
			{
				id: "faq-finbo-3",
				question: "Kto może ubiegać się o pożyczkę Finbo?",
				answer: "Według FAQ kandydat powinien mieć 18-78 lat, ważny dowód, własny telefon komórkowy i osobisty rachunek bankowy, polskie obywatelstwo oraz miejsce zamieszkania w Polsce i pełną zdolność do czynności prawnych. Nadal wymagana jest pozytywna ocena zdolności kredytowej."
			},
			{
				id: "faq-finbo-4",
				question: "Jaki jest numer telefonu do Finbo?",
				answer: "Biuro Obsługi Klienta: 22 266 81 70, e-mail: info@finbo.pl. Godziny: poniedziałek-piątek 8:00-20:00, sobota i niedziela 9:00-17:00. Wnioski i automatyczne wypłaty mogą mieć szerszą dostępność niż konsultanci."
			},
			{
				id: "faq-finbo-5",
				question: "Jaki jest kontakt do windykacji Finbo?",
				answer: "Oficjalny Dział Windykacji: 22 266 81 71 oraz windykacja@finbo.pl. Godziny: poniedziałek-piątek 8:00-18:00, sobota 9:00-17:00. Jeżeli nie możesz spłacić zobowiązania, skontaktuj się przed upływem terminu."
			},
			{
				id: "faq-finbo-6",
				question: "Gdzie znaleźć numer rachunku do spłaty Finbo?",
				answer: "Na stronie Kontakt wybierz bank, a w tytule przelewu podaj numer pożyczki, który znajdziesz po zalogowaniu. Przy wątpliwościach porównaj dane z umową. Nie używaj rachunku znalezionego w komentarzach, na forum lub w starej kopii strony."
			},
			{
				id: "faq-finbo-7",
				question: "Dlaczego Finbo prosi o przelew weryfikacyjny 1 grosz?",
				answer: "FAQ wyjaśnia, że opłata rejestracyjna 0,01 zł ma być wykonana z osobistego rachunku bankowego, którego dane odpowiadają formularzowi. Służy to potwierdzeniu zgodności danych. Nie przelewaj większej kwoty ani na rachunek przekazany poza oficjalnym procesem."
			},
			{
				id: "faq-finbo-8",
				question: "Czy Finbo działa 24/7 i wypłaca w weekend?",
				answer: "Finbo informuje, że przy wykorzystaniu Autopay i Kontomatik dla większości banków decyzje i wypłaty mogą działać całą dobę, 7 dni w tygodniu i w święta. Dostępność zależy od banku, poprawnej weryfikacji i systemu przelewów."
			},
			{
				id: "faq-finbo-9",
				question: "Co grozi za opóźnienie w spłacie Finbo?",
				answer: "Oficjalna strona wskazuje możliwość naliczenia odsetek za opóźnienie oraz działań windykacyjnych, a w określonych ustawą przypadkach także przekazania danych do biur informacji gospodarczej. Dokładne kwoty i warunki sprawdź w umowie; przy problemie zadzwoń do windykacji."
			},
			{
				id: "faq-finbo-10",
				question: "Czy Finbo może refinansować pożyczkę?",
				answer: "Nie należy zakładać, że refinansowanie będzie zawsze dostępne. Sprawdź swój Profil Klienta i zapytaj obsługę, czy istnieje konkretna propozycja. Przed zaakceptowaniem nowej umowy policz łączny koszt i upewnij się, że nie powstaje kolejne zobowiązanie ponad Twoje możliwości."
			}
		],
		sources: [
			{
				label: "Kontakt i windykacja",
				url: "https://www.finbo.pl/kontakt"
			},
			{
				label: "Oficjalne FAQ",
				url: "https://www.finbo.pl/pytania-i-odpowiedzi"
			},
			{
				label: "Jak spłacić pożyczkę",
				url: "https://www.finbo.pl/pozyczka/jak-splacic"
			}
		]
	},
	{
		offerId: "provident-nachwile",
		brand: "Provident naChwile",
		subtitle: "naChwile 0%, telefon, logowanie, ProviGo, spłata i zaległości",
		quickFacts: "Aktualna oferta Provident \"naChwile\" jest dostępna dla nowych klientów: 500-6 000 zł, 61 dni, RRSO 0% przy terminowej spłacie. Aplikacja ProviGo służy do zarządzania produktami i podglądu danych, ale nie umożliwia dokonywania płatności.",
		importantNote: "Provident ma różne produkty - chwilówkę naChwile, pożyczki ratalne, kartę i produkty obsługiwane z Doradcą. Nie przenoś kosztów i zasad jednego produktu na drugi.",
		contact: {
			phone: "+48 600 400 101",
			email: "bok@provident.pl (reklamacje: 600 400 150)",
			hours: "Pn-Pt 8:00-21:00, sob. 9:00-17:00"
		},
		items: [
			{
				id: "faq-provident-nachwile-1",
				question: "Jak zalogować się do Provident?",
				answer: "Dla obsługi produktów online korzystaj z oficjalnego Portalu Klienta lub aplikacji ProviGo, zależnie od rodzaju umowy. Pobieraj ProviGo tylko z Google Play lub App Store i aktywuj ją zgodnie z instrukcją Provident."
			},
			{
				id: "faq-provident-nachwile-2",
				question: "Czym jest aplikacja ProviGo i do czego służy?",
				answer: "ProviGo pozwala zarządzać pożyczką lub kartą, sprawdzać saldo, historię spłat, datę kolejnej wpłaty, dane Doradcy oraz aktualne informacje o produktach. Aplikacja jest bezpłatna i chroniona PIN-em; może obsługiwać także logowanie biometryczne."
			},
			{
				id: "faq-provident-nachwile-3",
				question: "Czy można spłacić pożyczkę Provident w aplikacji ProviGo?",
				answer: "Nie. Oficjalne FAQ aplikacji wskazuje, że ProviGo nie realizuje płatności. Spłatę należy wykonać zgodnie z umową - np. przelewem na wskazany rachunek lub przez Doradcę, jeżeli taka forma dotyczy Twojego produktu."
			},
			{
				id: "faq-provident-nachwile-4",
				question: "Jaki jest telefon do Provident?",
				answer: "Oficjalna strona Kontakt podaje numer +48 600 400 101 dla obsługi klienta. Opublikowane godziny pracy to poniedziałek-piątek 8:00-21:00 i sobota 9:00-17:00."
			},
			{
				id: "faq-provident-nachwile-5",
				question: "Gdzie zgłosić reklamację w Provident?",
				answer: "Na stronie kontaktowej Provident wskazuje m.in. adres bok@provident.pl oraz numer 600 400 150 dla reklamacji. W zgłoszeniu opisz konkretny produkt, daty i oczekiwane rozwiązanie, zachowując potwierdzenie wysłania."
			},
			{
				id: "faq-provident-nachwile-6",
				question: "Na czym polega darmowa pożyczka naChwile?",
				answer: "Provident promuje pożyczkę dla nowych klientów w kwocie 500-6 000 zł na 61 dni z RRSO 0%. Przy terminowej spłacie całkowity koszt wynosi 0 zł. Przed podpisaniem sprawdź indywidualny formularz informacyjny oraz kwotę do oddania."
			},
			{
				id: "faq-provident-nachwile-7",
				question: "Jakie warunki trzeba spełnić, aby dostać naChwile?",
				answer: "Provident wskazuje pełnoletność, ważny dowód, adres e-mail, telefon i własne konto bankowe. Firma ocenia zdolność kredytową i może wymagać potwierdzenia dochodu zależnie od oceny klienta i kwoty. Samo złożenie wniosku nie gwarantuje przyznania pożyczki."
			},
			{
				id: "faq-provident-nachwile-8",
				question: "Czy pieniądze z Provident mogą być na koncie w 15 minut?",
				answer: "Provident deklaruje możliwość wypłaty nawet w 15 minut od pozytywnej decyzji i potwierdzenia danych. Rzeczywisty czas zależy od procesu weryfikacji i dostępności przelewu natychmiastowego w banku klienta."
			},
			{
				id: "faq-provident-nachwile-9",
				question: "Czy Provident wypłaca pożyczki w weekend?",
				answer: "Możliwość otrzymania pieniędzy w weekend zależy od banku i dostępności przelewów natychmiastowych na Twoim rachunku. Nie wszystkie banki księgują przelewy w sobotę, niedzielę lub święto."
			},
			{
				id: "faq-provident-nachwile-10",
				question: "Co zrobić, gdy nie mogę spłacić raty Provident?",
				answer: "Skontaktuj się z Provident jak najwcześniej i zapytaj o procedurę dotyczącą Twojej umowy. Dostępne rozwiązania zależą od produktu i sytuacji. W przypadku trudności z płatnością nie opieraj się wyłącznie na ProviGo - aplikacja pokazuje dane, ale nie realizuje spłaty."
			}
		],
		sources: [
			{
				label: "Kontakt Provident",
				url: "https://www.provident.pl/kontakt"
			},
			{
				label: "Pierwsza pożyczka za darmo",
				url: "https://www.provident.pl/pierwsza-pozyczka-za-darmo"
			},
			{
				label: "Pożyczka online i FAQ",
				url: "https://www.provident.pl/pozyczka-internetowa"
			},
			{
				label: "Aplikacja ProviGo",
				url: "https://www.provident.pl/provigo"
			}
		]
	},
	{
		offerId: "miloan",
		brand: "MiLoan",
		subtitle: "Logowanie, pierwsza pożyczka, MiLoan Card, BIK, spłata i kontakt",
		quickFacts: "MiLoan oferuje nowym klientom pierwszą pożyczkę promocyjną do 3 000 zł na 30 dni z RRSO 0%, przy spełnieniu warunków i terminowej spłacie. Wiek wskazany w FAQ: 21-75 lat. MiLoan Card to osobny produkt i osobny podmiot obsługujący.",
		importantNote: "Nie myl pożyczki MiLoan z kartą MiLoan Card. Dla pożyczki MiLoan kontakt to +48 533 100 533; karta ma odrębną obsługę i odrębnego kredytodawcę.",
		contact: {
			phone: "+48 533 100 533",
			email: "obslugaklienta@miloan.pl",
			hours: "Pn-Pt 8:00-19:00"
		},
		items: [
			{
				id: "faq-miloan-1",
				question: "Jak zalogować się do MiLoan?",
				answer: "Wejdź na miloan.pl i otwórz Profil Klienta. Przy pierwszej pożyczce trzeba najpierw zarejestrować się i przejść weryfikację, a przy kolejnej można zalogować się do profilu, wybrać kwotę oraz okres i złożyć wniosek."
			},
			{
				id: "faq-miloan-2",
				question: "Czy MiLoan i MiLoan Card to to samo?",
				answer: "Nie. Pożyczka na miloan.pl jest krótkoterminową pożyczką gotówkową. MiLoan Card to osobny produkt kartowy prezentowany w card.miloan.pl, z odrębnym kredytodawcą i osobną infolinią. Przed kontaktem i płatnością sprawdź, którą umowę posiadasz."
			},
			{
				id: "faq-miloan-3",
				question: "Ile wynosi darmowa pierwsza pożyczka w MiLoan?",
				answer: "Oficjalna strona promocji wskazuje darmową pierwszą pożyczkę do 3 000 zł na 30 dni z RRSO 0%. Oferta jest dla nowych klientów i wymaga terminowej spłaty. Dostępna kwota zależy także od oceny wniosku."
			},
			{
				id: "faq-miloan-4",
				question: "Kto może ubiegać się o pożyczkę w MiLoan?",
				answer: "FAQ MiLoan wskazuje wiek 21-75 lat, polskie obywatelstwo i stałe zamieszkanie w Polsce, osobisty rachunek bankowy, aktywny telefon oraz rejestrację. Firma sprawdza zdolność kredytową i bazy informacji gospodarczej oraz BIK."
			},
			{
				id: "faq-miloan-5",
				question: "Jaki jest telefon i e-mail do MiLoan?",
				answer: "Kontakt do obsługi pożyczki: +48 533 100 533, e-mail obslugaklienta@miloan.pl. Oficjalna strona Kontakt podaje godziny poniedziałek-piątek 8:00-19:00. W sprawie karty MiLoan Card użyj numeru wskazanego na stronie card.miloan.pl."
			},
			{
				id: "faq-miloan-6",
				question: "Jak spłacić pożyczkę MiLoan?",
				answer: "Zaloguj się na miloan.pl i wybierz opcję \"Spłać\". Możesz skorzystać z szybkiego przelewu lub wykonać tradycyjny przelew według danych aktualnie podanych w profilu i FAQ. W tytule należy umieścić numer własnej pożyczki."
			},
			{
				id: "faq-miloan-7",
				question: "Czy można spłacić MiLoan przed terminem?",
				answer: "Tak. FAQ MiLoan wskazuje możliwość wcześniejszej spłaty w dowolnym momencie. Zaloguj się do profilu i wybierz \"Spłać\", aby zobaczyć kwotę aktualną na dzień płatności."
			},
			{
				id: "faq-miloan-8",
				question: "Czy MiLoan sprawdza BIK?",
				answer: "Tak. MiLoan informuje o sprawdzaniu BIK oraz baz ERIF, BIG InfoMonitor, KRD i platformy wymiany informacji pożyczkowej. Negatywne dane mogą wpłynąć na decyzję; nie oznacza to, że każdy przypadek jest oceniany identycznie."
			},
			{
				id: "faq-miloan-9",
				question: "Czy można mieć kilka aktywnych pożyczek w MiLoan?",
				answer: "Nie. Oficjalne FAQ wskazuje, że jednocześnie można posiadać tylko jedną aktywną pożyczkę w MiLoan. O kolejną można ubiegać się po potwierdzeniu spłaty poprzedniej."
			},
			{
				id: "faq-miloan-10",
				question: "Co zrobić, jeśli nie mam na spłatę MiLoan?",
				answer: "Skontaktuj się z obsługą klienta pod numerem +48 533 100 533 lub adresem obslugaklienta@miloan.pl, najlepiej przed terminem. Poproś o aktualne saldo, konsekwencje opóźnienia i dostępne opcje. Nie zakładaj, że firma automatycznie przedłuży pożyczkę."
			}
		],
		sources: [
			{
				label: "Kontakt MiLoan",
				url: "https://miloan.pl/contacts"
			},
			{
				label: "FAQ MiLoan",
				url: "https://miloan.pl/faq"
			},
			{
				label: "Darmowa pierwsza pożyczka",
				url: "https://miloan.pl/static/darmowe-chwilowki"
			},
			{
				label: "MiLoan Card - kontakt",
				url: "https://card.miloan.pl/contacts/"
			},
			{
				label: "Informacje o karcie MiLoan",
				url: "https://card.miloan.pl/info"
			}
		]
	},
	{
		offerId: "oros",
		brand: "Oros",
		subtitle: "Pożyczka do 7 000 zł, promocja, logowanie, kontakt i windykacja",
		quickFacts: "Oros działa w ramach Fincapital sp. z o.o. Oficjalne FAQ określa promocję 0% jako ofertę dla nowego klienta, który pożyczy co najmniej 7 000 zł i spłaci w terminie. Maksymalna pierwsza pożyczka w FAQ również wynosi 7 000 zł.",
		importantNote: "Warunek \"co najmniej 7 000 zł\" przy maksymalnej pierwszej kwocie 7 000 zł oznacza, że promocja 0% obejmuje w praktyce kwotę 7 000 zł.",
		contact: {
			phone: "22 153 00 01",
			email: "info@oros.pl",
			hours: "Pn-Pt 8:00-20:00, sob.-ndz. 9:00-17:00",
			collections: "22 153 00 02 · windykacja@oros.pl (Pn-Pt 8:00-18:00, sob. 9:00-17:00)"
		},
		items: [
			{
				id: "faq-oros-1",
				question: "Jak zalogować się do Oros?",
				answer: "Wejdź na oros.pl i kliknij \"Zaloguj\". Profil Klienta służy do obsługi wniosku i sprawdzenia informacji o pożyczce. Jeżeli nie możesz wejść na konto, korzystaj z oficjalnych opcji odzyskania dostępu i kontaktu ze strony Oros."
			},
			{
				id: "faq-oros-2",
				question: "Czy pierwsza pożyczka w Oros jest darmowa?",
				answer: "Tak, według oficjalnego FAQ promocja obejmuje nowego klienta, który pożyczy co najmniej 7 000 zł i spłaci zobowiązanie w terminie. Maksymalna pierwsza pożyczka wynosi 7 000 zł, więc promocja 0% dotyczy wyłącznie tej kwoty."
			},
			{
				id: "faq-oros-3",
				question: "Kto może ubiegać się o pożyczkę Oros?",
				answer: "FAQ wskazuje wiek 18-78 lat, ważny dowód, własny telefon komórkowy, osobisty rachunek bankowy, polskie obywatelstwo, miejsce zamieszkania w Polsce i pełną zdolność do czynności prawnych. Ostateczna decyzja zależy od oceny kredytowej."
			},
			{
				id: "faq-oros-4",
				question: "Jaki jest telefon do Oros?",
				answer: "Biuro Obsługi Klienta: 22 153 00 01, e-mail: info@oros.pl. Godziny: poniedziałek-piątek 8:00-20:00, sobota-niedziela 9:00-17:00. W święta godziny mogą się zmieniać."
			},
			{
				id: "faq-oros-5",
				question: "Jaki jest numer do windykacji Oros?",
				answer: "Oficjalny Dział Windykacji Oros podaje numer 22 153 00 02 i adres windykacja@oros.pl. Godziny pracy: poniedziałek-piątek 8:00-18:00, sobota 9:00-17:00. W sprawie zaległości kontaktuj się bezpośrednio z tym działem."
			},
			{
				id: "faq-oros-6",
				question: "Gdzie znaleźć dane do przelewu dla Oros?",
				answer: "Na stronie Kontakt wybierz bank, aby wyświetlić właściwy numer rachunku. W tytule przelewu wpisz numer pożyczki zgodnie z instrukcją. Odbiorcą jest Fincapital sp. z o.o. - nie przelewaj środków na rachunek przesłany przez osobę podającą się za windykatora bez weryfikacji."
			},
			{
				id: "faq-oros-7",
				question: "Czy Oros podejmuje decyzje i wypłaca pieniądze 24/7?",
				answer: "Serwis informuje, że przy użyciu Autopay i Kontomatik dla większości banków decyzje i wypłaty mogą być obsługiwane całodobowo, także w weekendy i święta. Sama infolinia działa w ograniczonych godzinach, a przelew zależy od banku i poprawnej weryfikacji."
			},
			{
				id: "faq-oros-8",
				question: "Czy można mieć dwie pożyczki w Oros?",
				answer: "Nie. FAQ wskazuje, że jednocześnie można mieć tylko jedną aktywną pożyczkę w Oros. O kolejną można ubiegać się po spłaceniu poprzedniej."
			},
			{
				id: "faq-oros-9",
				question: "Czy inne kredyty wykluczają pożyczkę Oros?",
				answer: "Według FAQ samo posiadanie aktywnego kredytu lub pożyczki w innej instytucji nie musi wykluczać wniosku, jeżeli nie występują opóźnienia w spłacie. Oros nadal ocenia zdolność kredytową i może odmówić finansowania."
			},
			{
				id: "faq-oros-10",
				question: "Co zrobić, gdy spóźnię się ze spłatą Oros?",
				answer: "Skontaktuj się z Działem Windykacji i poproś o aktualne saldo oraz sposób uregulowania należności. Opóźnienie może oznaczać utratę warunków promocji i dodatkowe koszty zgodnie z umową. Nie ignoruj wiadomości i wezwań."
			}
		],
		sources: [{
			label: "Kontakt i windykacja",
			url: "https://www.oros.pl/kontakt"
		}, {
			label: "Oficjalne FAQ Oros",
			url: "https://www.oros.pl/pytania-i-odpowiedzi"
		}]
	},
	{
		offerId: "smart-pozyczka",
		brand: "Smart Pożyczka",
		subtitle: "Promocja 0%, logowanie, refinansowanie, dane do spłaty i kontakt",
		quickFacts: "Smart Pożyczka jest serwisem obsługiwanym przez Aventus Group sp. z o.o. Pierwsza pożyczka objęta promocją jest oferowana w przedziale 2 100-8 000 zł z RRSO 0%. Kwoty niższe niż 2 100 zł są płatne, a kolejne pożyczki mogą być droższe.",
		importantNote: "Serwis opisuje refinansowanie jako nową umowę u innego pożyczkodawcy, który spłaca dotychczasowe zobowiązanie. Oferta zależy od podmiotu refinansującego i nie jest automatycznym przesunięciem terminu.",
		contact: {
			phone: "85 871 00 49",
			email: "info@smartpozyczka.pl",
			hours: "Pn-Pt 8:00-20:00, sob. 8:00-18:00"
		},
		items: [
			{
				id: "faq-smart-pozyczka-1",
				question: "Jak zalogować się do Smart Pożyczka?",
				answer: "Wejdź na smartpozyczka.pl i wybierz Profil Klienta. Hasło ustawiasz podczas rejestracji. Jeżeli nie działa, użyj opcji \"Zapomniałeś hasła?\" i podaj numer telefonu lub e-mail z rejestracji; serwis informuje o wysłaniu nowego hasła SMS-em."
			},
			{
				id: "faq-smart-pozyczka-2",
				question: "Co to za firma Smart Pożyczka - kto udziela pożyczki?",
				answer: "Stronę i obsługę serwisu prowadzi Aventus Group sp. z o.o., która występuje jako pośrednik kredytowy. Umowę zawierasz z pożyczkodawcą wskazanym w propozycji. Nazwę kredytodawcy oraz koszty sprawdź w formularzu informacyjnym i umowie."
			},
			{
				id: "faq-smart-pozyczka-3",
				question: "Ile wynosi darmowa pożyczka Smart Pożyczka?",
				answer: "Aktualne FAQ i regulamin promocyjny wskazują przedział 2 100-8 000 zł dla pierwszej pożyczki objętej promocją 0%. Kwota 2 000 zł i niższe nie są objęte tą promocją. Warunkiem jest pozytywna decyzja i spełnienie zasad promocji."
			},
			{
				id: "faq-smart-pozyczka-4",
				question: "Jaki jest kontakt telefoniczny do Smart Pożyczka?",
				answer: "Biuro Obsługi Klienta: 85 871 00 49, e-mail info@smartpozyczka.pl. Standardowe godziny opublikowane na stronie to poniedziałek-piątek 8:00-20:00 i sobota 8:00-18:00. W dni świąteczne mogą obowiązywać inne godziny."
			},
			{
				id: "faq-smart-pozyczka-5",
				question: "Czy Smart Pożyczka wypłaca pieniądze w weekend?",
				answer: "Serwis podaje, że pożyczkodawca może zlecać wypłatę niezależnie od pory dnia, weekendu i świąt. Pojawienie się środków na rachunku zależy jednak od banku klienta i sesji przelewów."
			},
			{
				id: "faq-smart-pozyczka-6",
				question: "Gdzie znaleźć dane do spłaty Smart Pożyczka?",
				answer: "Dane do spłaty są dostępne po zalogowaniu w Profilu Klienta, w sekcji Twoja pożyczka. Przed przelewem sprawdź numer rachunku, identyfikator i aktualną kwotę. Jeżeli wykonałeś przelew w weekend lub po sesji, zaksięgowanie może nastąpić w najbliższym dniu roboczym."
			},
			{
				id: "faq-smart-pozyczka-7",
				question: "Czy można wcześniej spłacić Smart Pożyczka?",
				answer: "Tak. FAQ Smart Pożyczki potwierdza możliwość spłaty przed terminem. Dane do zapłaty sprawdzisz w profilu klienta. Zachowaj potwierdzenie przelewu do momentu, gdy status pożyczki zostanie zaktualizowany."
			},
			{
				id: "faq-smart-pozyczka-8",
				question: "Na czym polega refinansowanie w Smart Pożyczka?",
				answer: "Refinansowanie polega na zawarciu nowej umowy z innym pożyczkodawcą, który spłaca dotychczasowe zobowiązanie. Jeśli oferta jest dostępna, pojawia się w Profilu Klienta w zakładce Twoja pożyczka. Przeczytaj nową umowę i policz całkowity koszt - refinansowanie może zwiększyć koszt zadłużenia."
			},
			{
				id: "faq-smart-pozyczka-9",
				question: "Czy Smart Pożyczka sprawdza BIK?",
				answer: "FAQ wymienia m.in. KRD, KBIG, CRIF i ERIF oraz historię zobowiązań u pożyczkodawcy. Ostateczne zasady oceny i zakres sprawdzanych rejestrów zależą od podmiotu udzielającego pożyczki."
			},
			{
				id: "faq-smart-pozyczka-10",
				question: "Co zrobić, gdy nie mogę spłacić Smart Pożyczka?",
				answer: "Skontaktuj się z biurem pod numerem 85 871 00 49 i sprawdź, czy w Profilu Klienta pojawiła się oferta refinansowania. Zapytaj o aktualne saldo i koszty po terminie. Nie zakładaj, że sama wiadomość do konsultanta wstrzymuje naliczanie kosztów."
			}
		],
		sources: [
			{
				label: "Kontakt Smart Pożyczka",
				url: "https://smartpozyczka.pl/kontakt/"
			},
			{
				label: "Oficjalne FAQ",
				url: "https://smartpozyczka.pl/pytania-i-odpowiedzi/?tab=wszystkie"
			},
			{
				label: "Warunki i refinansowanie",
				url: "https://smartpozyczka.pl/pytania-i-odpowiedzi/?tab=warunki-przyznania-pozyczki"
			}
		]
	},
	{
		offerId: "feniko",
		brand: "Feniko",
		subtitle: "Logowanie, kontakt, godziny, promocja 0%, spłata i monitoring należności",
		quickFacts: "Feniko Finanse sp. z o.o. udostępnia Panel Klienta, w którym znajdują się umowa, harmonogram i dane do spłaty. Obowiązującą kwotę i warunki dla konkretnego wniosku określają kalkulator, formularz informacyjny oraz umowa.",
		importantNote: "Dedykowana strona promocji \"pierwsza pożyczka za darmo\" wskazuje zakres do 3 000 zł, natomiast na wybranych podstronach Feniko pojawiają się limity do 5 000 zł na 61 dni. Wiążąca kwota zawsze znajduje się w formularzu umowy.",
		contact: {
			phone: "22 123 03 03",
			email: "kontakt@feniko.pl",
			hours: "Pn-Pt 7:30-20:00, sob. 9:00-13:00",
			collections: "32 661 43 03 (Dział Monitoringu Należności - tylko odbieranie połączeń)"
		},
		items: [
			{
				id: "faq-feniko-1",
				question: "Jak zalogować się do Feniko?",
				answer: "Wejdź na feniko.pl i przejdź do Panelu Klienta. W panelu znajdziesz dokumenty dotyczące zobowiązania, harmonogram, aktualną kwotę do spłaty oraz status wniosku. Używaj adresu wpisanego samodzielnie w przeglądarce."
			},
			{
				id: "faq-feniko-2",
				question: "Jaki jest telefon do Feniko?",
				answer: "Oficjalna infolinia Feniko: 22 123 03 03. Adres e-mail: kontakt@feniko.pl. Konsultanci pracują poniedziałek-piątek 7:30-20:00 oraz w soboty 9:00-13:00."
			},
			{
				id: "faq-feniko-3",
				question: "Jaki jest numer do windykacji lub monitoringu należności Feniko?",
				answer: "Feniko publikuje osobny numer Działu Monitoringu Należności: 32 661 43 03. W sprawach ogólnych użyj infolinii 22 123 03 03. Firma zaznacza, że podane numery są przeznaczone do odbierania połączeń - nie wykonuje z nich połączeń wychodzących."
			},
			{
				id: "faq-feniko-4",
				question: "W jakich godzinach pracuje Feniko?",
				answer: "Według oficjalnej strony konsultanci są dostępni w dni powszednie 7:30-20:00 oraz w soboty 9:00-13:00. Strona ostrzega też, że kontakt telefoniczny poza tymi godzinami może być próbą podszywania się pod firmę."
			},
			{
				id: "faq-feniko-5",
				question: "Ile wynosi darmowa pierwsza pożyczka w Feniko?",
				answer: "Dedykowana strona promocji i regulamin wskazują pierwszą pożyczkę do 3 000 zł bez kosztów, podczas gdy na części innych podstron Feniko pojawiają się kwoty do 5 000 zł na 61 dni. Przed złożeniem wniosku sprawdź suwak, formularz informacyjny oraz regulamin przypisany do Twojego wniosku."
			},
			{
				id: "faq-feniko-6",
				question: "Jakie dokumenty i dochód są potrzebne w Feniko?",
				answer: "FAQ Feniko wskazuje na ważny dowód osobisty, dane z dokumentu, numer PESEL, własne konto bankowe oraz udokumentowany dochód. Firma wymienia m.in. umowę o pracę, zlecenie, dzieło, emeryturę i rentę. Ostateczna lista wymagań może zależeć od oceny wniosku."
			},
			{
				id: "faq-feniko-7",
				question: "Gdzie znajdę umowę i numer rachunku do spłaty Feniko?",
				answer: "Oficjalne FAQ podaje, że umowa i harmonogram są w Panelu Klienta oraz na e-mailu użytym przy rejestracji. Numer rachunku do spłaty znajduje się w umowie i panelu. Nie korzystaj z rachunku przekazanego przez osobę dzwoniącą."
			},
			{
				id: "faq-feniko-8",
				question: "Czy można przesunąć termin spłaty Feniko?",
				answer: "FAQ Feniko odpowiada, że nie ma możliwości przesunięcia terminu spłaty określonego w umowie. Jeśli przewidujesz problem, skontaktuj się z firmą przed terminem i poproś o przedstawienie dostępnych możliwości - sam kontakt nie zmienia daty płatności."
			},
			{
				id: "faq-feniko-9",
				question: "Jak długo czeka się na decyzję i pieniądze z Feniko?",
				answer: "Feniko deklaruje możliwość otrzymania środków nawet w około 15 minut, ale wymaga to pozytywnej oceny zdolności kredytowej i sprawnej weryfikacji. Czas wpływu przelewu zależy również od banku."
			},
			{
				id: "faq-feniko-10",
				question: "Co zrobić, gdy nie przychodzi kod lub link do logowania Feniko?",
				answer: "Sprawdź foldery Spam i Oferty oraz upewnij się, że wpisujesz ten sam e-mail, którego użyto do rejestracji. FAQ sugeruje ponowne wygenerowanie kodu lub reset hasła; jeśli nadal nie działa, zadzwoń na 22 123 03 03 w godzinach pracy."
			}
		],
		sources: [
			{
				label: "Kontakt i monitoring należności",
				url: "https://feniko.pl/kontakt"
			},
			{
				label: "Oficjalne FAQ i logowanie",
				url: "https://feniko.pl/faq"
			},
			{
				label: "Pierwsza pożyczka 0%",
				url: "https://feniko.pl/pierwsza-pozyczka-za-darmo"
			},
			{
				label: "Pożyczka telefoniczna i opis promocji",
				url: "https://feniko.pl/pozyczka-przez-telefon"
			},
			{
				label: "Oferta chwilówki online",
				url: "https://feniko.pl/pozyczka-chwilowka-online"
			}
		]
	},
	{
		offerId: "instafin",
		brand: "InstaFin",
		subtitle: "Promocja 1 100-5 000 zł, logowanie SMS, kontakt, spłata i reklamacje",
		quickFacts: "Aktualny regulamin promocji InstaFin (od 1.09.2026 r. do odwołania) obejmuje pierwszą pożyczkę od 1 100 do 5 000 zł na maksymalnie 30 dni. Promocja polega na rabacie 100% prowizji i odsetek, pod warunkiem terminowej spłaty.",
		importantNote: "Jeśli pierwsza pożyczka promocyjna zostanie spłacona po terminie, regulamin przewiduje anulowanie promocji i powrót prowizji oraz odsetek, a także możliwość naliczenia odsetek za opóźnienie.",
		contact: {
			phone: "+48 888 800 086 / +48 734 770 021",
			email: "info@instafin.pl",
			hours: "Pn-Pt 8:00-17:00",
			collections: "+48 880 457 508 (wsparcie przy spłacie i windykacja)"
		},
		items: [
			{
				id: "faq-instafin-1",
				question: "Jak zalogować się do InstaFin?",
				answer: "Na instafin.pl kliknij \"Zaloguj się\", wpisz numer telefonu i poczekaj na jednorazowe hasło SMS. Wpisz je w formularzu logowania. Firma wskazuje, że Profil Klienta pozwala sprawdzać aktualne saldo i dane do spłaty."
			},
			{
				id: "faq-instafin-2",
				question: "Jaka jest darmowa promocja InstaFin?",
				answer: "Regulamin promocji obowiązujący od 1 września 2026 r. do odwołania obejmuje pierwszą pożyczkę w kwocie 1 100-5 000 zł na maksymalnie 30 dni. Promocja polega na rabacie 100% prowizji i odsetek, a warunkiem jest spłata najpóźniej w dniu wskazanym w umowie."
			},
			{
				id: "faq-instafin-3",
				question: "Kto może wnioskować o pożyczkę w InstaFin?",
				answer: "FAQ firmy wskazuje wiek 20-75 lat, polskie obywatelstwo lub kartę stałego pobytu, aktywny rachunek bankowy, pełną zdolność do czynności prawnych i brak zaległości przekraczających 6 miesięcy. Wymagana jest pozytywna ocena zdolności kredytowej."
			},
			{
				id: "faq-instafin-4",
				question: "Jaki jest telefon do InstaFin?",
				answer: "Obsługa klienta: +48 888 800 086 oraz +48 734 770 021. Wsparcie przy spłacie i windykacja: +48 880 457 508. Aktualne godziny podane na stronie kontaktowej to poniedziałek-piątek 8:00-17:00."
			},
			{
				id: "faq-instafin-5",
				question: "Jaki jest e-mail do InstaFin?",
				answer: "Regulamin promocji wskazuje adres info@instafin.pl do reklamacji i kontaktu elektronicznego. Jeżeli otrzymasz wiadomość z innej domeny lub ktoś żąda kodów bankowych, zweryfikuj kontakt przez oficjalną stronę."
			},
			{
				id: "faq-instafin-6",
				question: "Czy InstaFin sprawdza BIK i inne zobowiązania?",
				answer: "InstaFin informuje, że ocenia każdy wniosek indywidualnie. Negatywny wpis w BIK nie oznacza automatycznej odmowy, ale firma sprawdza zdolność kredytową i inne informacje. Samo posiadanie kredytu w innej instytucji nie musi automatycznie wykluczać wniosku."
			},
			{
				id: "faq-instafin-7",
				question: "Jak szybko InstaFin wydaje decyzję i wypłaca pieniądze?",
				answer: "FAQ firmy opisuje decyzję w ciągu kilku minut i ekspresowy przelew po pozytywnej decyzji. Wypłata trafia na konto wykorzystane do weryfikacji. Czas może się wydłużyć, jeśli potrzebne są dodatkowe wyjaśnienia lub wystąpi problem z bankiem."
			},
			{
				id: "faq-instafin-8",
				question: "Jak spłacić pożyczkę InstaFin?",
				answer: "Zaloguj się do Profilu Klienta i wybierz \"Spłać pożyczkę\", a następnie przejdź przez płatność w swoim banku. Możliwy jest także tradycyjny przelew, ale aktualny numer rachunku, tytuł i kwotę sprawdź bezpośrednio w profilu lub umowie."
			},
			{
				id: "faq-instafin-9",
				question: "Co się stanie, jeśli spłacę InstaFin po terminie?",
				answer: "Regulamin przewiduje, że spóźniona spłata anuluje rabat promocyjny. Wtedy do spłaty wracają standardowe prowizja i odsetki, a pożyczkodawca może naliczyć także odsetki za opóźnienie. Przy problemie skontaktuj się z działem wsparcia przy spłacie przed terminem."
			},
			{
				id: "faq-instafin-10",
				question: "Czy mogę odstąpić od umowy InstaFin?",
				answer: "FAQ firmy wskazuje prawo odstąpienia od umowy pożyczki w ciągu 14 dni od jej zawarcia. Złóż oświadczenie w sposób przewidziany w umowie i poproś o potwierdzenie przyjęcia. Samo odstąpienie nie oznacza, że można zatrzymać wypłacony kapitał - rozliczenie odbywa się zgodnie z przepisami i dokumentami."
			}
		],
		sources: [
			{
				label: "Kontakt i wsparcie przy spłacie",
				url: "https://instafin.pl/kontakt/"
			},
			{
				label: "Oficjalne FAQ InstaFin",
				url: "https://instafin.pl/pytania-i-odpowiedzi/"
			},
			{
				label: "Regulamin promocji 0% (PDF)",
				url: "https://instafin.pl/wp-content/uploads/2026/09/Regulamin-Promocji-Pierwsza-Pozyczka-Promocyjna-01.09.2026.pdf"
			}
		]
	}
];
var BRAND_FAQ_IDS = new Set(BRAND_FAQS.map((b) => b.offerId));
// src/components/LoanLogo.tsx
var BRAND_LOGOS = {
	instafin: {
		src: "/assets/logos/instafin.webp",
		width: 123,
		height: 20
	},
	feniko: {
		src: "/assets/logos/feniko.webp",
		width: 184,
		height: 37
	},
	"smart-pozyczka": {
		src: "/assets/logos/smart-pozyczka.webp",
		width: 130,
		height: 43
	},
	oros: {
		src: "/assets/logos/oros.webp",
		width: 493,
		height: 102
	},
	wonga: {
		src: "/assets/logos/wonga.webp",
		width: 240,
		height: 81
	},
	"pozyczka-plus": {
		src: "/assets/logos/pozyczka-plus.webp",
		width: 167,
		height: 45
	},
	vivigo: {
		src: "/assets/logos/vivigo.webp",
		width: 370,
		height: 100
	},
	kuki: {
		src: "/assets/logos/kuki.webp",
		width: 191,
		height: 46
	},
	finbo: {
		src: "/assets/logos/finbo.webp",
		width: 454,
		height: 136
	},
	"provident-nachwile": {
		src: "/assets/logos/provident-nachwile.webp",
		width: 563,
		height: 105
	},
	miloan: {
		src: "/assets/logos/miloan.webp",
		width: 450,
		height: 140
	}
};
/**
* Zoptymalizowane logotypy WebP dostarczone przez właściciela serwisu (stałe wymiary bez przesunięcia układu).
* Dla marek bez przekazanego pliku graficznego (np. Rodzinne Pożyczki) lub w razie błędu ładowania
* wyświetlany jest jednolity typograficzny monogram.
*/
function LoanLogo({ offerId, brand, isDirectModel, eager = false }) {
	const [hasError, setHasError] = import_react.useState(false);
	const logo = BRAND_LOGOS[offerId];
	if (logo && !hasError) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "flex h-12 w-[124px] shrink-0 items-center justify-center border border-line bg-white px-2.5 py-1.5 rounded-[2px] sm:w-[136px]",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
			src: logo.src,
			width: logo.width,
			height: logo.height,
			alt: `Logo ${brand}`,
			loading: eager ? "eager" : "lazy",
			decoding: eager ? "sync" : "async",
			referrerPolicy: "no-referrer",
			onError: () => setHasError(true),
			className: "max-h-full max-w-full object-contain"
		})
	});
	const initials = getBrandInitials(brand);
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "flex h-12 w-[124px] shrink-0 items-center justify-center border border-line bg-paper rounded-[2px] sm:w-[136px]",
		"aria-hidden": "true",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: `inline-flex h-8 w-8 items-center justify-center font-display text-xs font-extrabold tracking-tight rounded-[2px] ${isDirectModel ? "bg-ink text-white" : "bg-fanta text-white"}`,
			children: initials
		})
	});
}
// src/components/RankingSection.tsx
function RankingSection({ offers, onNavigate }) {
	const [filters, setFilters] = import_react.useState(DEFAULT_CATALOG_FILTERS);
	const [sortBy, setSortBy] = import_react.useState("default");
	const visibleOffers = import_react.useMemo(() => {
		return sortOffers(filterOffers(offers, filters), sortBy);
	}, [
		offers,
		filters,
		sortBy
	]);
	const hasActiveFilters = filters.query !== "" || filters.model !== "all" || filters.maxAmount !== "all" || filters.term !== "all" || filters.fee !== "all" || filters.onlyNoIncomeDoc;
	const resetAll = () => {
		setFilters(DEFAULT_CATALOG_FILTERS);
		setSortBy("default");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "ranking",
		"aria-labelledby": "ranking-heading",
		className: "scroll-mt-20 border-b border-line bg-white py-12 md:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col gap-3 border-b border-ink pb-5 md:flex-row md:items-end md:justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						id: "ranking-heading",
						className: "font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
						children: "Ranking 0% - porównanie parametrów promocji"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-1.5 max-w-2xl text-sm text-ink-muted",
						children: [
							"Wyłącznie marki z potwierdzoną promocją 0% dla nowych klientów (stan na",
							" ",
							CATALOG_META.dataAsOfPl,
							"). Bez oceny punktowej i bez narzuconych pozycji 1-12."
						]
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-sm font-medium text-ink tabular-nums whitespace-nowrap shrink-0",
						children: [
							"Wyświetlono: ",
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
								className: "font-mono",
								children: visibleOffers.length
							}),
							" z",
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono",
								children: offers.length
							}),
							" marek"
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					role: "region",
					"aria-label": "Filtry i sortowanie zestawienia",
					className: "mt-6 border border-line bg-paper p-4 sm:p-5 rounded-[2px]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-12",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "lg:col-span-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									htmlFor: "filter-search",
									className: "block text-xs font-bold text-ink",
									children: "Szukaj marki, firmy lub operatora"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative mt-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, {
										className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted",
										"aria-hidden": "true"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										id: "filter-search",
										type: "search",
										value: filters.query,
										onChange: (e) => setFilters((prev) => ({
											...prev,
											query: e.target.value
										})),
										placeholder: "Np. Wonga, Fincapital, Aventus...",
										className: "h-10 w-full border border-line bg-white pl-9 pr-3 text-sm text-ink rounded-[2px] placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "lg:col-span-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									htmlFor: "filter-model",
									className: "block text-xs font-bold text-ink",
									children: "Model"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									id: "filter-model",
									value: filters.model,
									onChange: (e) => setFilters((prev) => ({
										...prev,
										model: e.target.value
									})),
									className: "mt-1.5 h-10 w-full border border-line bg-white pl-3 pr-7 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "all",
											children: "Wszystkie"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "direct",
											children: "Bezpośredni"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "intermediary",
											children: "Z pośrednikiem"
										})
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "lg:col-span-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									htmlFor: "filter-max",
									className: "block text-xs font-bold text-ink",
									children: "Maks. kwota 0%"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									id: "filter-max",
									value: filters.maxAmount,
									onChange: (e) => setFilters((prev) => ({
										...prev,
										maxAmount: e.target.value
									})),
									className: "mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "all",
											children: "Wszystkie kwoty"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "upTo3000",
											children: "Do 3 000 zł"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "upTo5000",
											children: "Do 5 000 zł"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "upTo6000",
											children: "Do 6 000 zł"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "over6000",
											children: "Powyżej 6 000 zł"
										})
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "lg:col-span-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									htmlFor: "filter-term",
									className: "block text-xs font-bold text-ink",
									children: "Okres promo"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									id: "filter-term",
									value: filters.term,
									onChange: (e) => setFilters((prev) => ({
										...prev,
										term: e.target.value
									})),
									className: "mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "all",
											children: "Wszystkie okresy"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "30",
											children: "30 dni"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "61",
											children: "61 dni"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "65",
											children: "65 dni"
										})
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "sm:col-span-2 lg:col-span-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									htmlFor: "sort-order",
									className: "block text-xs font-bold text-ink",
									children: "Sortuj według"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									id: "sort-order",
									value: sortBy,
									onChange: (e) => setSortBy(e.target.value),
									className: "mt-1.5 h-10 w-full border border-ink bg-white pl-3 pr-8 text-sm font-medium text-ink rounded-[2px] focus:border-cola focus:outline-none",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "default",
											children: "Kolejność domyślna"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "nameAsc",
											children: "Nazwa marki: A-Z"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "maxDesc",
											children: "Maks. kwota 0%: najwyższa"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "minAsc",
											children: "Min. kwota 0%: najniższa"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "termDesc",
											children: "Okres promo: najdłuższy"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "repeatDesc",
											children: "Kolejna: najwyższa"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "feeAsc",
											children: "Opłata weryf.: najniższa"
										})
									]
								})]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-x-6 gap-y-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 text-sm text-ink",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									htmlFor: "filter-fee",
									className: "text-xs font-bold text-ink-muted",
									children: "Weryfikacja tożsamości:"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									id: "filter-fee",
									value: filters.fee,
									onChange: (e) => setFilters((prev) => ({
										...prev,
										fee: e.target.value
									})),
									className: "h-8 border border-line bg-white px-2 text-xs text-ink rounded-[2px]",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "all",
											children: "Wszystkie"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "zeroBankLogin",
											children: "0 zł (logowanie do banku)"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "paidTransfer",
											children: "Przelew symboliczny (0,01-0,10 zł)"
										})
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "inline-flex cursor-pointer items-center gap-2 text-sm text-ink select-none",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "checkbox",
									checked: filters.onlyNoIncomeDoc,
									onChange: (e) => setFilters((prev) => ({
										...prev,
										onlyNoIncomeDoc: e.target.checked
									})),
									className: "h-4 w-4 accent-sprite rounded-[2px]"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Ukryj oferty wymagające dokumentu dochodu" })]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: resetAll,
							disabled: !hasActiveFilters && sortBy === "default",
							className: "inline-flex items-center gap-1.5 border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink rounded-[2px] hover:border-ink disabled:cursor-not-allowed disabled:opacity-45 transition-colors whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), "Wyczyść filtry"]
						})]
					})]
				}),
				visibleOffers.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-8 border border-line bg-paper px-6 py-12 text-center rounded-[2px]",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-display text-lg font-bold text-ink",
							children: "Brak pozycji spełniających wybrane kryteria"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mt-2 text-sm text-ink-muted",
							children: [
								"Zmień filtry lub wyczyść wyszukiwanie, aby wyświetlić wszystkie ",
								offers.length,
								" marek."
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: resetAll,
							className: "mt-5 inline-flex items-center gap-2 bg-ink px-4 py-2 text-xs font-bold text-white rounded-[2px] hover:bg-cola transition-colors",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), "Resetuj filtry"]
						})
					]
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-6 space-y-3",
					"data-testid": "ranking-list",
					children: visibleOffers.map((offer, index) => {
						const isExpiringSoon = offer.brand === "Rodzinne Pożyczki";
						const isSingleAmountOnly = offer.minPromoAmount !== null && offer.maxPromoAmount !== null && offer.minPromoAmount === offer.maxPromoAmount;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
							"data-testid": "ranking-item",
							className: "border border-line bg-white rounded-[2px] hover:border-ink transition-colors",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(285px,1.25fr)_minmax(460px,2.05fr)_auto] lg:items-center lg:gap-7",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-col items-start gap-2.5 min-w-0 sm:flex-row sm:items-start sm:gap-3.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoanLogo, {
											offerId: offer.id,
											brand: offer.brand,
											isDirectModel: offer.isDirectModel,
											eager: index < 2
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
													className: "font-display text-lg font-bold leading-snug text-ink",
													children: offer.brand
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "mt-0.5 text-xs leading-normal text-ink-muted",
													children: offer.product
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "mt-1 text-[11px] leading-snug text-ink-muted",
													children: [offer.isDirectModel ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "font-medium text-ink",
														children: "Pożyczkodawca bezpośredni"
													}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "font-medium text-fanta-dark",
														children: offer.model
													}), isExpiringSoon && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "mx-1.5",
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "font-semibold text-cola",
														children: "Ważna do 31.12.2026"
													})] })]
												})
											]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("dl", {
										className: "grid grid-cols-2 gap-x-5 gap-y-3 border-t border-line pt-4 sm:grid-cols-4 sm:gap-x-4 lg:border-t-0 lg:pt-0 xl:gap-x-5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
													className: "text-xs text-ink-muted whitespace-nowrap",
													children: "Zakres 0%"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("dd", {
													className: "mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap",
													children: formatPromoRange(offer.minPromoAmount, offer.maxPromoAmount)
												}),
												isSingleAmountOnly && /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
													className: "text-[11px] text-fanta-dark whitespace-nowrap",
													children: "stała kwota 7 000 zł"
												})
											] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
													className: "text-xs text-ink-muted whitespace-nowrap",
													children: "Okres / RRSO"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("dd", {
													className: "mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap",
													children: formatTermDisplay(offer)
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("dd", {
													className: "text-xs font-medium text-sprite-dark tabular-nums whitespace-nowrap",
													children: [
														"RRSO ",
														offer.promoRrso,
														" (terminowo)"
													]
												})
											] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
													className: "text-xs text-ink-muted whitespace-nowrap",
													children: "Opłata weryf."
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("dd", {
													className: "mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap",
													children: formatVerificationFee(offer.verificationFee)
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("dd", {
													className: "text-xs text-ink-muted whitespace-nowrap",
													children: offer.verificationFee === 0 ? "Logowanie do banku" : `Wiek: ${formatAgeBounds(offer.requirements.ageMin, offer.requirements.ageMax)}`
												})
											] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [offer.repeatLoanMax !== null ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
												className: "text-xs text-ink-muted whitespace-nowrap",
												children: "Kolejna kwota"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("dd", {
												className: "mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap",
												children: ["do ", formatPlnOrEmpty(offer.repeatLoanMax)]
											})] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
												className: "text-xs text-ink-muted whitespace-nowrap",
												children: "Wiek klienta"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
												className: "mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap",
												children: formatAgeBounds(offer.requirements.ageMin, offer.requirements.ageMax)
											})] }), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
												className: "text-xs text-ink-muted whitespace-nowrap",
												children: offer.requirements.requiresIncomeDoc ? "Wymaga dok. dochodu" : "Wg oceny zdolności"
											})] })
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-col items-stretch border-t border-line pt-4 lg:items-end lg:border-t-0 lg:pt-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
											href: offer.offerUrl,
											target: "_blank",
											rel: "sponsored nofollow noopener noreferrer",
											title: `Otwórz stronę pożyczki ${offer.brand} (${offer.product}) - link partnerski (sponsored), zewnętrzna witryna`,
											"data-affiliate-slot": offer.id,
											className: "inline-flex w-full items-center justify-center gap-2 bg-cola px-5 py-2.5 text-sm font-bold text-white rounded-[2px] hover:bg-cola-dark transition-colors whitespace-nowrap lg:w-auto",
											children: ["Strona pożyczki", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowUpRight, {
												className: "h-4 w-4 shrink-0",
												"aria-hidden": "true"
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "mt-1.5 text-center text-[11px] text-ink-muted whitespace-nowrap lg:text-right",
											children: "Link partnerski (sponsored)"
										})]
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("details", {
								className: "border-t border-line bg-paper/60",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("summary", {
									className: "flex items-center justify-between gap-4 px-4 py-2.5 text-xs font-medium text-ink-muted hover:text-ink sm:px-5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "truncate",
										children: [
											"Szczegóły oferty, wymogi i dokumenty",
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "mx-2",
												"aria-hidden": "true",
												children: "·"
											}),
											offer.legalLender
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, {
										className: "faq-chevron-icon h-4 w-4 shrink-0 text-ink-muted",
										"aria-hidden": "true"
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "border-t border-line bg-white px-4 py-5 text-sm leading-relaxed text-ink sm:px-5",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "grid gap-6 md:grid-cols-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "space-y-2.5",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
													className: "font-display text-sm font-bold text-ink",
													children: "Warunki promocji i podmiot prawny"
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("dl", {
													className: "space-y-1.5 text-xs text-ink-muted",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Pożyczkodawca prawny: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.legalLender
														})] }),
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Pośrednik / operator: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.operator
														})] }),
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Status oferty: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.status
														})] }),
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Warunek 0%: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.conditionZero
														})] }),
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Konsekwencja spóźnienia: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.delayConsequence
														})] }),
														offer.optionalServices && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Weryfikacja / usługi opcjonalne: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.optionalServices
														})] }),
														offer.repeatRrso && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "RRSO kolejnej / standardowej: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.repeatRrso
														})] })
													]
												})]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "space-y-2.5",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
													className: "font-display text-sm font-bold text-ink",
													children: "Wymogi formalne i weryfikacja"
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("dl", {
													className: "space-y-1.5 text-xs text-ink-muted",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Wiek: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: formatAgeBounds(offer.requirements.ageMin, offer.requirements.ageMax)
														})] }),
														offer.requirements.citizenship && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Obywatelstwo / rezydencja: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.requirements.citizenship
														})] }),
														offer.requirements.idDocument && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Dokument tożsamości: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.requirements.idDocument
														})] }),
														offer.requirements.verificationMethod && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Weryfikacja: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.requirements.verificationMethod
														})] }),
														offer.requirements.incomeDocs && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Dochód / zaświadczenia: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.requirements.incomeDocs
														})] }),
														offer.requirements.registries && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "BIK / rejestry: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.requirements.registries
														})] }),
														offer.requirements.peselBlock && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Zastrzeżony PESEL: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.requirements.peselBlock
														})] }),
														offer.requirements.activeLoanLimit && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Aktywne pożyczki: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: offer.requirements.activeLoanLimit
														})] }),
														(offer.requirements.channel || offer.requirements.hours) && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
															className: "inline font-semibold text-ink",
															children: "Kanał i dostępność: "
														}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
															className: "inline",
															children: [offer.requirements.channel, offer.requirements.hours].filter(Boolean).join(" · ")
														})] })
													]
												})]
											})]
										}),
										offer.tableNote && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "mt-4 border-t border-line pt-3 text-xs text-fanta-dark",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
													className: "font-semibold",
													children: "Ważna uwaga:"
												}),
												" ",
												offer.tableNote
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 text-xs",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("a", {
													href: offer.primarySourceUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													title: `Oficjalna strona oferty ${offer.brand}`,
													className: "font-medium text-ink underline hover:text-cola",
													children: "Źródło główne ↗"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("a", {
													href: offer.regulationUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													title: `Regulamin promocji lub dokument informacyjny ${offer.brand}`,
													className: "font-medium text-ink underline hover:text-cola",
													children: "Regulamin / dokument ↗"
												}),
												offer.requirements.sourceUrl && offer.requirements.sourceUrl !== offer.primarySourceUrl && /* @__PURE__ */ import_jsx_runtime.jsx("a", {
													href: offer.requirements.sourceUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													title: `Oficjalne informacje o wymogach ${offer.brand}`,
													className: "font-medium text-ink underline hover:text-cola",
													children: "Wymogi i FAQ ↗"
												}),
												BRAND_FAQ_IDS.has(offer.id) && /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
													href: `/#faq-marka-${offer.id}`,
													onClick: (e) => {
														if (onNavigate) {
															e.preventDefault();
															onNavigate(`/#faq-marka-${offer.id}`);
														}
													},
													title: `Przejdź do FAQ marki ${offer.brand} (10 pytań, logowanie, kontakt, spłata)`,
													className: "font-bold text-cola hover:underline sm:ml-auto",
													children: [
														"FAQ ",
														offer.brand,
														" (10 pytań) ↓"
													]
												})
											]
										})
									]
								})]
							})]
						}, offer.id);
					})
				})
			]
		})
	});
}
// src/components/CostComparison.tsx
function CostComparison({ offers }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "koszty",
		"aria-labelledby": "koszty-heading",
		className: "scroll-mt-20 border-b border-line bg-paper py-12 md:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "border-b border-ink pb-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						id: "koszty-heading",
						className: "font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
						children: "Koszty: terminowa spłata vs. utrata promocji i kolejna pożyczka"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-1.5 max-w-3xl text-sm text-ink-muted",
						children: [
							"Przykłady reprezentatywne z dokumentów ofertowych (stan na ",
							CATALOG_META.dataAsOfPl,
							"). Przedstawione liczby mają charakter informacyjny i nie stanowią indywidualnej oferty."
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-6 overflow-x-auto border border-line bg-white rounded-[2px]",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
						className: "w-full min-w-[780px] border-collapse text-left text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
							className: "border-b border-ink bg-paper text-ink",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-bold",
									children: "Marka"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-bold",
									children: "Przykład 0% (terminowo)"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-bold",
									children: "Weryfikacja / opłata rejestracyjna"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-bold",
									children: "Koszt po utracie 0%"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-bold",
									children: "Kolejna / standardowa pożyczka (RRSO)"
								})
							]
						}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
							className: "divide-y divide-line",
							children: offers.map((offer) => {
								const lossDisplay = offer.costs.afterPromoLossCost !== null ? Number.isFinite(Number(offer.costs.afterPromoLossCost)) ? formatPlnOrEmpty(Number(offer.costs.afterPromoLossCost), 2) : offer.costs.afterPromoLossCost : "";
								return /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
									className: "align-top hover:bg-paper/50",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											scope: "row",
											className: "px-4 py-3 font-display text-sm font-bold text-ink whitespace-nowrap",
											children: offer.brand
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
											className: "px-4 py-3 tabular-nums",
											children: [offer.costs.promoAmount !== null && offer.costs.promoDays !== null && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "font-mono font-semibold text-ink whitespace-nowrap",
												children: [
													formatPlnOrEmpty(offer.costs.promoAmount),
													" / ",
													offer.costs.promoDays,
													" dni"
												]
											}), (offer.costs.promoCost !== null || offer.costs.promoRrso) && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "mt-0.5 text-sprite-dark font-medium whitespace-nowrap",
												children: [
													offer.costs.promoCost !== null && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: ["Koszt: ", formatPlnOrEmpty(offer.costs.promoCost)] }),
													offer.costs.promoCost !== null && offer.costs.promoRrso && " · ",
													offer.costs.promoRrso && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: ["RRSO ", offer.costs.promoRrso] })
												]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-4 py-3 text-ink-muted max-w-[230px]",
											children: offer.costs.verificationFeeNote ?? ""
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-4 py-3 font-mono tabular-nums text-fanta-dark whitespace-nowrap",
											children: lossDisplay
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-4 py-3 text-ink-muted max-w-[260px]",
											children: offer.costs.standardRrso ?? ""
										})
									]
								}, offer.id);
							})
						})]
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-3 text-xs text-ink-muted",
					children: "Uwaga: przy utracie promocji dla Pożyczka Plus podano łączną kwotę do spłaty (8 960,91 zł dla 8 000 zł / 30 dni; koszt standardowy 960,91 zł), a dla Oros, Kuki i Finbo - sam koszt kredytu (840,90 zł dla 7 000 zł / 30 dni)."
				})
			]
		})
	});
}
// src/components/ReferenceSections.tsx
function ReferenceSections() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			id: "posrednicy",
			"aria-labelledby": "posrednicy-heading",
			className: "scroll-mt-20 border-b border-line bg-white py-12 md:py-16",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "border-b border-ink pb-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						id: "posrednicy-heading",
						className: "font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
						children: "Pośrednicy i agregatory (osobna lista)"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-1.5 max-w-3xl text-sm text-ink-muted",
						children: [
							"Poniższe serwisy pośredniczą w przekazywaniu wniosków do partnerów i",
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
								className: "font-semibold text-ink",
								children: "nie gwarantują własnej pożyczki 0%"
							}),
							". Ostatecznego pożyczkodawcę oraz koszty określa dopiero oferta partnera."
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-6 grid gap-4 md:grid-cols-2",
					children: INTERMEDIARIES.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "flex flex-col justify-between border border-line bg-paper/50 p-5 rounded-[2px]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "font-display text-lg font-bold text-ink",
									children: item.name
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-xs font-medium text-ink-muted",
									children: [
										item.type,
										" · Gwarancja 0%: ",
										item.guaranteesOwnZero
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-2 text-xs font-medium text-ink",
								children: item.tableDeclaration
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1.5 text-xs leading-relaxed text-ink-muted",
								children: item.description
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1.5 text-xs leading-relaxed text-ink-muted",
								children: item.usageNote
							})
						] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-4 flex items-center justify-between border-t border-line pt-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
								href: item.url,
								target: "_blank",
								rel: "sponsored nofollow noopener noreferrer",
								title: `Otwórz stronę pośrednika ${item.name} - nie gwarantuje własnej pożyczki 0% (sponsored)`,
								className: "inline-flex items-center gap-1.5 text-xs font-bold text-cola hover:underline",
								children: ["Strona serwisu", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowUpRight, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[11px] text-ink-muted",
								children: "Pośrednik (sponsored)"
							})]
						})]
					}, item.id))
				})]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			id: "wykluczone",
			"aria-labelledby": "wykluczone-heading",
			className: "scroll-mt-20 border-b border-line bg-paper py-12 md:py-16",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "border-b border-ink pb-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						id: "wykluczone-heading",
						className: "font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
						children: "Pozycje wykluczone z rankingu 0%"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1.5 max-w-3xl text-sm text-ink-muted",
						children: "Marki i grupy produktowe nieuwzględnione w głównym zestawieniu wraz z krótkim uzasadnieniem."
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-6 overflow-x-auto border border-line bg-white rounded-[2px]",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
						className: "w-full min-w-[640px] border-collapse text-left text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
							className: "border-b border-ink bg-paper text-ink",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-bold",
									children: "Marka / grupa"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-bold",
									children: "Powód wyłączenia"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-bold",
									children: "Uzasadnienie"
								})
							]
						}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
							className: "divide-y divide-line",
							children: EXCLUDED_ENTRIES.map((entry) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
								className: "align-top hover:bg-paper/40",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										scope: "row",
										className: "px-4 py-3 font-display text-sm font-bold text-ink whitespace-nowrap",
										children: entry.brandOrGroup
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "px-4 py-3 font-medium text-fanta-dark",
										children: entry.reason
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "px-4 py-3 text-ink-muted",
										children: entry.justification
									})
								]
							}, entry.id))
						})]
					})
				})]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			id: "metodyka",
			"aria-labelledby": "metodyka-heading",
			className: "scroll-mt-20 border-b border-line bg-white py-12 md:py-16",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "border-b border-ink pb-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							id: "metodyka-heading",
							className: "font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
							children: "Metodyka porównania i wykryte rozbieżności"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-1.5 max-w-3xl text-sm text-ink-muted",
							children: "Zestawienie nie stosuje arbitralnej punktacji ani wag - porównanie opiera się na jawnych parametrach promocji oraz regulaminach pożyczkodawców."
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-6 border border-fanta/50 bg-paper p-5 rounded-[2px]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "font-display text-base font-bold text-ink",
							children: "Istotne różnice w ofertach i regulaminach"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("dl", {
							className: "mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs",
							children: DISCREPANCIES.map((d) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "border border-line bg-white p-3 rounded-[2px]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
									className: "font-bold text-ink",
									children: d.brand
								}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
									className: "mt-1 leading-relaxed text-ink-muted",
									children: d.detail
								})]
							}, d.brand))
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("details", {
						className: "mt-6 border border-line bg-white rounded-[2px]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("summary", {
							className: "px-5 py-3.5 text-sm font-bold text-ink hover:bg-paper",
							children: [
								"Rozwiń pełną listę kryteriów porównania (",
								METHODOLOGY_ITEMS.length,
								" pozycji)"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "overflow-x-auto border-t border-line",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
								className: "w-full min-w-[680px] border-collapse text-left text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
									className: "border-b border-line bg-paper text-ink",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											scope: "col",
											className: "px-4 py-2.5 font-bold",
											children: "Parametr"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											scope: "col",
											className: "px-4 py-2.5 font-bold",
											children: "Dlaczego ma znaczenie"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											scope: "col",
											className: "px-4 py-2.5 font-bold",
											children: "Jak porównywać / uwagi"
										})
									]
								}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
									className: "divide-y divide-line",
									children: METHODOLOGY_ITEMS.map((m) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
										className: "align-top",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("th", {
												scope: "row",
												className: "px-4 py-2.5 font-semibold text-ink",
												children: m.parameter
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("td", {
												className: "px-4 py-2.5 text-ink-muted",
												children: m.whyItMatters
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("td", {
												className: "px-4 py-2.5 text-ink-muted",
												children: m.howToCompare
											})
										]
									}, m.parameter))
								})]
							})
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			id: "zrodla",
			"aria-labelledby": "zrodla-heading",
			className: "scroll-mt-20 border-b border-line bg-paper py-12 md:py-16",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "border-b border-ink pb-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						id: "zrodla-heading",
						className: "font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
						children: [
							"Źródła oficjalne i regulaminy (",
							VERIFIED_SOURCES.length,
							")"
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1.5 text-sm text-ink-muted",
						children: "Pełna lista zweryfikowanych dokumentów i stron pożyczkodawców z datą sprawdzenia."
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("details", {
					className: "mt-6 border border-line bg-white rounded-[2px]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("summary", {
						className: "px-5 py-3.5 text-sm font-bold text-ink hover:bg-paper",
						children: [
							"Pokaż wszystkie ",
							VERIFIED_SOURCES.length,
							" zweryfikowanych źródeł i linków do regulaminów"
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "overflow-x-auto border-t border-line",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
							className: "w-full min-w-[720px] border-collapse text-left text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
								className: "border-b border-line bg-paper text-ink",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										scope: "col",
										className: "px-4 py-2.5 font-bold",
										children: "Marka"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										scope: "col",
										className: "px-4 py-2.5 font-bold",
										children: "Typ źródła"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										scope: "col",
										className: "px-4 py-2.5 font-bold",
										children: "Zakres potwierdzony"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										scope: "col",
										className: "px-4 py-2.5 font-bold",
										children: "Data"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										scope: "col",
										className: "px-4 py-2.5 font-bold",
										children: "Link"
									})
								]
							}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
								className: "divide-y divide-line",
								children: VERIFIED_SOURCES.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
									className: "align-top",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											scope: "row",
											className: "px-4 py-2.5 font-semibold text-ink whitespace-nowrap",
											children: s.brand
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-4 py-2.5 text-ink-muted whitespace-nowrap",
											children: s.type
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-4 py-2.5 text-ink-muted",
											children: s.confirms
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-4 py-2.5 font-mono text-ink-muted whitespace-nowrap",
											children: s.checkedAt
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "px-4 py-2.5 whitespace-nowrap",
											children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
												href: s.url,
												target: "_blank",
												rel: "noopener noreferrer",
												title: `Otwórz źródło oficjalne: ${s.brand} - ${s.type}`,
												className: "font-medium text-cola underline hover:text-cola-dark",
												children: "Otwórz ↗"
											})
										})
									]
								}, `${s.brand}-${s.url}`))
							})]
						})
					})]
				})]
			})
		})
	] });
}
// src/data/faq.ts
/**
* Ogólne pytania i odpowiedzi o promocjach 0% (stan na 25.12.2026).
* Każde pytanie jako H3 w natywnym <details>, podsekcje jako H4, kotwice #faq-...
*/
var FAQ_ITEMS = [
	{
		id: "faq-kiedy-0-procent",
		question: "Kiedy pierwsza pożyczka faktycznie ma koszt 0 zł i RRSO 0%?",
		intro: "W zestawieniu 12 marek warunek 0% dotyczy wyłącznie spełnienia wymogów regulaminu promocji - zwykle pierwszej umowy u danego pożyczkodawcy, mieszczącej się w promocyjnym zakresie kwot i okresu, oraz terminowej spłaty całości zobowiązania. Pożyczkodawca ocenia zdolność kredytową indywidualnie.",
		subsections: [{
			heading: "Minimalne kwoty i stałe progi promocyjne",
			body: "Zakres darmowej promocji bywa węższy niż standardowy kalkulator pożyczkodawcy. W Oros, Kuki i Finbo warunek minimum 7 000 zł oraz limit pierwszej pożyczki 7 000 zł oznacza w praktyce darmowość wyłącznie dla kwoty 7 000 zł. W InstaFin darmowy zakres zaczyna się od 1 100 zł, a w Pożyczka Plus i Smart Pożyczka - od 2 100 zł."
		}, {
			heading: "Dlaczego zawsze warto sprawdzić formularz umowy?",
			body: "Przed zatwierdzeniem wniosku należy przeczytać formularz informacyjny i umowę dla konkretnej kwoty - tam znajduje się wiążące RRSO, całkowity koszt kredytu oraz ostateczny termin spłaty."
		}]
	},
	{
		id: "faq-oplata-weryfikacyjna",
		question: "Czy przy darmowej chwilówce występują opłaty weryfikacyjne lub usługi opcjonalne?",
		intro: "Całkowity koszt kredytu przy terminowej spłacie wynosi 0 zł. W większości serwisów tożsamość potwierdza się bezpłatnie przez logowanie do banku (np. Kontomatik lub usługa AIS), a część pożyczkodawców stosuje symboliczny przelew rejestracyjny.",
		subsections: [{
			heading: "Logowanie do banku bez opłaty (0 zł)",
			body: "InstaFin, Feniko, Smart Pożyczka, Pożyczka Plus, Provident naChwile, MiLoan i Rodzinne Pożyczki umożliwiają weryfikację rachunku online poprzez logowanie do bankowości elektronicznej (Kontomatik / AIS / TransactionLink) bez przelewu rejestracyjnego."
		}, {
			heading: "Symboliczne przelewy rejestracyjne i pakiety opcjonalne",
			body: "Oros, Kuki i Finbo wskazują opłatę rejestracyjną 0,01 zł z własnego konta. Vivigo podaje 0,01 zł zwykłym przelewem lub 1 zł przez Autopay (ze zwrotem opłaty). Wonga udostępnia przelew 0,10 zł lub logowanie do bankowości online. W InstaFin występuje opcjonalny pakiet Chroń PESEL za 100 zł - jego zakup nie wpływa na decyzję kredytową."
		}]
	},
	{
		id: "faq-rozbieznosci-regulaminow",
		question: "Na jakie różnice w regulaminach i stronach ofert warto zwrócić uwagę?",
		intro: "Oficjalne regulaminy promocji i strony produktów zawierają istotne szczegóły, które nie zawsze widać w skróconych hasłach reklamowych.",
		subsections: [{
			heading: "Feniko oraz Rodzinne Pożyczki",
			body: "Dla Feniko dedykowana strona promocji i regulamin określają zakres 300-3 000 zł na 61 dni, choć na części innych podstron pojawiają się kwoty do 5 000 zł - wiążąca jest zawsze kwota w formularzu umowy. W przypadku Rodzinnych Pożyczek regulamin I Edycji obowiązuje do 31.12.2026."
		}, {
			heading: "Provident naChwile i dokumenty dochodowe",
			body: "Strona produktu Provident naChwile wymienia oprócz dowodu osobistego i rachunku bankowego także możliwość wymagania dokumentu potwierdzającego dochody. Również Feniko wskazuje wymóg udokumentowanego stałego dochodu."
		}]
	},
	{
		id: "faq-utrata-promocji",
		question: "Co dzieje się w przypadku opóźnienia w spłacie lub utraty promocji 0%?",
		intro: "W regulaminach ujętych marek niedotrzymanie terminu spłaty prowadzi do anulowania rabatu promocyjnego oraz naliczenia standardowych kosztów umownych i ewentualnych odsetek za opóźnienie.",
		subsections: [{
			heading: "Przykłady z regulaminów i formularzy",
			body: "Dla 7 000 zł / 30 dni w Oros, Kuki i Finbo standardowy przykład kosztu wynosi 840,90 zł (do spłaty 7 840,90 zł, RRSO 297,58%). Dla 8 000 zł / 30 dni w Pożyczka Plus przykład standardowy wskazuje do spłaty 8 960,91 zł (koszt 960,91 zł, RRSO 297,52%). Dla Rodzinnych Pożyczek formularz dla 3 000 zł / 61 dni po przekroczeniu terminu wskazuje 422,84 zł kosztu (łącznie 3 422,84 zł, RRSO 120%)."
		}],
		note: "Przykłady mają charakter informacyjny i pochodzą z dokumentów sprawdzonych 25.12.2026."
	},
	{
		id: "faq-posrednicy-a-bezposredni",
		question: "Czym różni się pożyczkodawca bezpośredni od pośrednika lub agregatora?",
		intro: "Pożyczkodawca bezpośredni sam udziela pożyczki na własny rachunek (InstaFin, Feniko, Wonga, Vivigo, Provident naChwile, MiLoan, Rodzinne Pożyczki). Część marek działa z udziałem operatora lub pośrednika (Fincapital dla Oros, Kuki i Finbo; Aventus Group dla Smart Pożyczka i Pożyczka Plus).",
		subsections: [{
			heading: "Dlaczego 8 serwisów pośredniczących jest w osobnej sekcji?",
			body: "Serwisy takie jak Modna Pożyczka, OnlinePożyczka.pl, SolCredit, Finpug, Crezu, Cashtero, Zaimoo oraz Payto nie gwarantują własnej pożyczki 0%. Przekazują wniosek do partnerów, więc finalny kredytodawca i koszt zależą dopiero od otrzymanej oferty."
		}]
	},
	{
		id: "faq-dlaczego-wykluczono",
		question: "Dlaczego część znanych firm nie znalazła się w głównym zestawieniu 0%?",
		intro: "Do głównego katalogu nie włączono produktów, które nie spełniają ścisłej definicji bezkosztowej chwilówki przelewowej 0% (RRSO 0% przy terminowej spłacie).",
		subsections: [{
			heading: "Powody wyłączeń",
			body: "Wykluczono m.in. Creditstar (0% odsetek, ale występują prowizja i koszty całkowite), karty i limity odnawialne (Netcredit, Halvo, Cardina, AXI-card), produkty ratalne (Wonga na Raty), oferty płatne od pierwszej umowy (EasyPLN, Ekspres Pożyczka, Wandoo/Avinto, AvaFin/Extra Portfel) oraz Letocredit (0,01%, a nie RRSO 0%)."
		}]
	},
	{
		id: "faq-linki-sponsored",
		question: "Jak działają przyciski \"Strona pożyczki\" (linki sponsored)?",
		intro: "Przyciski \"Strona pożyczki\" oznaczone atrybutem rel=\"sponsored nofollow\" są miejscem na linki partnerskie i prowadzą do oficjalnych adresów ofert pożyczkodawców.",
		subsections: [{
			heading: "Brak oceny punktowej i neutralność zestawienia",
			body: "W zestawieniu celowo nie nadano punktów ani pozycji 1-12. Obecność w katalogu nie stanowi indywidualnej rekomendacji ani porady finansowej."
		}]
	}
];
// src/components/FaqSection.tsx
/**
* Sekcja FAQ zgodna ze ścisłymi wytycznymi:
* - każde pytanie jako nagłówek H3 wewnątrz natywnego <details>,
* - podsekcje wewnątrz odpowiedzi jako H4,
* - każde pytanie ma własny stabilny atrybut id do kotwicy #,
* - wejście z kotwicy #faq-... otwiera odpowiedź od razu i przewija do pytania.
*/
function FaqSection() {
	const [openIds, setOpenIds] = import_react.useState(() => {
		if (typeof window === "undefined") return {};
		const targetId = parseFaqHash(window.location.hash);
		return targetId ? { [targetId]: true } : {};
	});
	import_react.useEffect(() => {
		const syncFromHash = () => {
			const targetId = parseFaqHash(window.location.hash);
			if (!targetId) return;
			setOpenIds((prev) => ({
				...prev,
				[targetId]: true
			}));
			requestAnimationFrame(() => {
				const el = document.getElementById(targetId);
				if (el) {
					if (el instanceof HTMLDetailsElement) el.open = true;
					el.scrollIntoView({
						behavior: "smooth",
						block: "start"
					});
				}
			});
		};
		syncFromHash();
		window.addEventListener("hashchange", syncFromHash);
		return () => window.removeEventListener("hashchange", syncFromHash);
	}, []);
	const handleToggle = (id, isOpen) => {
		setOpenIds((prev) => ({
			...prev,
			[id]: isOpen
		}));
	};
	const handleAnchorClick = (e, id) => {
		e.preventDefault();
		e.stopPropagation();
		const newHash = `#${id}`;
		window.history.pushState(null, "", newHash);
		setOpenIds((prev) => ({
			...prev,
			[id]: true
		}));
		const el = document.getElementById(id);
		if (el) {
			if (el instanceof HTMLDetailsElement) el.open = true;
			el.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "faq",
		"aria-labelledby": "faq-heading",
		className: "scroll-mt-20 bg-white py-12 md:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-4xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "border-b border-ink pb-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						id: "faq-heading",
						className: "font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
						children: "Najczęściej zadawane pytania (FAQ)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1.5 text-sm text-ink-muted",
						children: "Każde pytanie posiada własną kotwicę (#). Otwarcie linku z kotwicą natychmiast rozwija powiązaną odpowiedź."
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-6 space-y-3",
					children: FAQ_ITEMS.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("details", {
						id: item.id,
						open: Boolean(openIds[item.id]),
						onToggle: (e) => handleToggle(item.id, e.currentTarget.open),
						className: "scroll-mt-24 border border-line bg-white rounded-[2px] transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("summary", {
							className: "flex items-start justify-between gap-4 px-5 py-4 hover:bg-paper",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-baseline gap-2.5 min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "font-display text-base font-bold leading-snug text-ink sm:text-lg",
									children: item.question
								}), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: `#${item.id}`,
									onClick: (e) => handleAnchorClick(e, item.id),
									title: `Bezpośredni link do pytania: ${item.question}`,
									"aria-label": `Bezpośredni link do pytania: ${item.question}`,
									className: "inline-flex shrink-0 items-center text-ink-muted hover:text-cola transition-colors",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Link2, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									})
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Plus, {
								className: "faq-plus-icon mt-1 h-5 w-5 shrink-0 text-cola",
								"aria-hidden": "true"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "border-t border-line bg-paper/45 px-5 py-5 text-sm leading-relaxed text-ink",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "max-w-prose text-ink",
									children: item.intro
								}),
								item.subsections && item.subsections.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "mt-4 space-y-4",
									children: item.subsections.map((sub) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
										className: "font-display text-sm font-bold text-ink",
										children: sub.heading
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-1 max-w-prose text-sm leading-relaxed text-ink-muted",
										children: sub.body
									})] }, sub.heading))
								}),
								item.note && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-4 border-t border-line pt-3 text-xs text-ink-muted",
									children: item.note
								})
							]
						})]
					}, item.id))
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-6 text-xs text-ink-muted",
					children: [
						"Szukasz pytań o logowanie, numer infolinii lub spłatę konkretnej firmy?",
						" ",
						/* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: "#faq-marek",
							title: "Przejdź do osobnych sekcji FAQ dla 11 marek (110 pytań)",
							className: "font-bold text-cola underline hover:text-cola-dark",
							children: "Przejdź do FAQ poszczególnych marek (11 firm, 110 pytań) ↓"
						})
					]
				})
			]
		})
	});
}
// src/components/BrandFaqSection.tsx
var DIRECT_MODEL_MAP = new Map(VERIFIED_OFFERS.map((o) => [o.id, o.isDirectModel]));
var ALL_BRAND_IDS = BRAND_FAQS.map((b) => b.offerId);
/**
* Osobne sekcje FAQ dla 11 marek (110 pytań i odpowiedzi):
* - każda marka w natywnym <details id="faq-marka-<slug>"> z logotypem WebP i danymi kontaktowymi,
* - każde pytanie jako nagłówek H3 wewnątrz natywnego <details id="faq-<slug>-<numer>">,
* - podsekcje (kontakt i godziny obsługi) jako H4,
* - wejście z kotwicy #faq-<slug>-<n> otwiera zarówno blok marki, jak i konkretne pytanie.
*/
function BrandFaqSection() {
	const [openBrands, setOpenBrands] = import_react.useState(() => {
		if (typeof window === "undefined") return {};
		const { brandOfferId } = resolveBrandFaqTarget(window.location.hash, ALL_BRAND_IDS);
		return brandOfferId ? { [brandOfferId]: true } : {};
	});
	const [openQuestions, setOpenQuestions] = import_react.useState(() => {
		if (typeof window === "undefined") return {};
		const { questionId } = resolveBrandFaqTarget(window.location.hash, ALL_BRAND_IDS);
		return questionId ? { [questionId]: true } : {};
	});
	import_react.useEffect(() => {
		const syncFromHash = () => {
			const { brandOfferId, questionId } = resolveBrandFaqTarget(window.location.hash, ALL_BRAND_IDS);
			if (!brandOfferId) return;
			setOpenBrands((prev) => ({
				...prev,
				[brandOfferId]: true
			}));
			if (questionId) setOpenQuestions((prev) => ({
				...prev,
				[questionId]: true
			}));
			requestAnimationFrame(() => {
				const brandEl = document.getElementById(`faq-marka-${brandOfferId}`);
				if (brandEl instanceof HTMLDetailsElement) brandEl.open = true;
				const targetId = questionId ?? `faq-marka-${brandOfferId}`;
				const targetEl = document.getElementById(targetId);
				if (targetEl) {
					if (targetEl instanceof HTMLDetailsElement) targetEl.open = true;
					targetEl.scrollIntoView({
						behavior: "smooth",
						block: "start"
					});
				}
			});
		};
		syncFromHash();
		window.addEventListener("hashchange", syncFromHash);
		return () => window.removeEventListener("hashchange", syncFromHash);
	}, []);
	const openAndScroll = (e, brandOfferId, questionId) => {
		e.preventDefault();
		e.stopPropagation();
		const targetId = questionId ?? `faq-marka-${brandOfferId}`;
		window.history.pushState(null, "", `#${targetId}`);
		setOpenBrands((prev) => ({
			...prev,
			[brandOfferId]: true
		}));
		if (questionId) setOpenQuestions((prev) => ({
			...prev,
			[questionId]: true
		}));
		requestAnimationFrame(() => {
			const brandEl = document.getElementById(`faq-marka-${brandOfferId}`);
			if (brandEl instanceof HTMLDetailsElement) brandEl.open = true;
			const targetEl = document.getElementById(targetId);
			if (targetEl) {
				if (targetEl instanceof HTMLDetailsElement) targetEl.open = true;
				targetEl.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			}
		});
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "faq-marek",
		"aria-labelledby": "faq-marek-heading",
		className: "scroll-mt-20 border-t border-line bg-paper py-12 md:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "border-b border-ink pb-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						id: "faq-marek-heading",
						className: "font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl",
						children: "FAQ dla poszczególnych marek (11 firm, 110 pytań)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1.5 max-w-3xl text-sm text-ink-muted",
						children: "Osobne pytania i odpowiedzi dotyczące logowania, kontaktu, spłaty, promocji 0% oraz postępowania przy opóźnieniu. Dane do spłaty i aktualną kwotę zawsze potwierdzaj w umowie lub oficjalnym Profilu Klienta."
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("nav", {
					"aria-label": "Szybkie przejście do FAQ wybranej marki",
					className: "mt-6",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
						className: "flex flex-wrap gap-2",
						children: BRAND_FAQS.map((chapter) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: `#faq-marka-${chapter.offerId}`,
							onClick: (e) => openAndScroll(e, chapter.offerId, null),
							title: `Przejdź do FAQ marki ${chapter.brand} (10 pytań)`,
							className: "inline-flex items-center border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink rounded-[2px] hover:border-ink hover:text-cola transition-colors",
							children: chapter.brand
						}) }, chapter.offerId))
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-6 space-y-3",
					"data-testid": "brand-faq-list",
					children: BRAND_FAQS.map((chapter) => {
						const isDirect = DIRECT_MODEL_MAP.get(chapter.offerId) ?? true;
						const isBrandOpen = Boolean(openBrands[chapter.offerId]);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("details", {
							id: `faq-marka-${chapter.offerId}`,
							"data-testid": `brand-faq-${chapter.offerId}`,
							open: isBrandOpen,
							onToggle: (e) => {
								const open = e.currentTarget.open;
								setOpenBrands((prev) => ({
									...prev,
									[chapter.offerId]: open
								}));
							},
							className: "scroll-mt-24 border border-line bg-white rounded-[2px] hover:border-ink transition-colors",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("summary", {
								className: "flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-5 hover:bg-paper/60",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex min-w-0 items-center gap-3.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoanLogo, {
										offerId: chapter.offerId,
										brand: chapter.brand,
										isDirectModel: isDirect
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-baseline gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "font-display text-lg font-extrabold text-ink",
												children: chapter.brand
											}), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
												href: `#faq-marka-${chapter.offerId}`,
												onClick: (e) => openAndScroll(e, chapter.offerId, null),
												title: `Bezpośredni link do FAQ marki ${chapter.brand}`,
												"aria-label": `Bezpośredni link do FAQ marki ${chapter.brand}`,
												className: "inline-flex shrink-0 items-center text-ink-muted hover:text-cola",
												children: /* @__PURE__ */ import_jsx_runtime.jsx(Link2, {
													className: "h-3.5 w-3.5",
													"aria-hidden": "true"
												})
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "mt-0.5 text-xs text-ink-muted",
											children: chapter.subtitle
										})]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-4 shrink-0 ml-auto",
									children: [
										chapter.contact.phone && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "hidden md:inline font-mono text-xs text-ink-muted whitespace-nowrap",
											children: ["tel. ", chapter.contact.phone]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-xs font-bold text-ink whitespace-nowrap",
											children: [chapter.items.length, " pytań"]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, {
											className: "faq-chevron-icon h-5 w-5 shrink-0 text-cola",
											"aria-hidden": "true"
										})
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "border-t border-line bg-white px-4 py-5 sm:px-6 sm:py-6",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid gap-4 md:grid-cols-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "border-l-2 border-ink bg-paper p-4 text-xs leading-relaxed text-ink",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
												className: "font-display text-xs font-bold text-ink",
												children: "Najważniejsze fakty"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "mt-1 text-ink-muted",
												children: chapter.quickFacts
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "border-l-2 border-fanta bg-[#fff8f1] p-4 text-xs leading-relaxed text-ink",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
												className: "font-display text-xs font-bold text-fanta-dark",
												children: "Ważne zastrzeżenie"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "mt-1 text-ink",
												children: chapter.importantNote
											})]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "mt-4 border border-line bg-paper/50 p-4 rounded-[2px]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h4", {
											className: "font-display text-xs font-bold text-ink",
											children: ["Kontakt i godziny obsługi - ", chapter.brand]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("dl", {
											className: "mt-2 grid gap-x-6 gap-y-1.5 text-xs text-ink-muted sm:grid-cols-2",
											children: [
												chapter.contact.phone && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
													className: "inline font-semibold text-ink",
													children: "Telefon: "
												}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
													className: "inline font-mono text-ink",
													children: chapter.contact.phone
												})] }),
												chapter.contact.email && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
													className: "inline font-semibold text-ink",
													children: "E-mail: "
												}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
													className: "inline font-mono text-ink",
													children: chapter.contact.email
												})] }),
												chapter.contact.hours && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
													className: "inline font-semibold text-ink",
													children: "Godziny pracy: "
												}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
													className: "inline",
													children: chapter.contact.hours
												})] }),
												chapter.contact.collections && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
													className: "inline font-semibold text-ink",
													children: "Windykacja / wsparcie: "
												}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
													className: "inline",
													children: chapter.contact.collections
												})] })
											]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "mt-5 space-y-2.5",
										children: chapter.items.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("details", {
											id: item.id,
											open: Boolean(openQuestions[item.id]),
											onToggle: (e) => {
												e.stopPropagation();
												const open = e.currentTarget.open;
												setOpenQuestions((prev) => ({
													...prev,
													[item.id]: open
												}));
											},
											className: "scroll-mt-24 border border-line bg-white rounded-[2px]",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("summary", {
												className: "flex items-start justify-between gap-4 px-4 py-3 hover:bg-paper/70",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex min-w-0 items-baseline gap-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
														className: "font-display text-sm font-bold leading-snug text-ink sm:text-[15px]",
														children: item.question
													}), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
														href: `#${item.id}`,
														onClick: (e) => openAndScroll(e, chapter.offerId, item.id),
														title: `Bezpośredni link do pytania: ${item.question}`,
														"aria-label": `Bezpośredni link do pytania: ${item.question}`,
														className: "inline-flex shrink-0 items-center text-ink-muted hover:text-cola transition-colors",
														children: /* @__PURE__ */ import_jsx_runtime.jsx(Link2, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														})
													})]
												}), /* @__PURE__ */ import_jsx_runtime.jsx(Plus, {
													className: "faq-plus-icon mt-0.5 h-4 w-4 shrink-0 text-cola",
													"aria-hidden": "true"
												})]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "border-t border-line bg-paper/40 px-4 py-3.5 text-sm leading-relaxed text-ink",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "max-w-prose",
													children: item.answer
												}), item.subHeading && item.subBody && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "mt-3",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
														className: "font-display text-xs font-bold text-ink",
														children: item.subHeading
													}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
														className: "mt-1 max-w-prose text-xs text-ink-muted",
														children: item.subBody
													})]
												})]
											})]
										}, item.id))
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-bold text-ink",
											children: "Oficjalne strony:"
										}), chapter.sources.map((src) => /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
											href: src.url,
											target: "_blank",
											rel: "noopener noreferrer",
											title: `Oficjalna strona ${chapter.brand}: ${src.label}`,
											className: "font-medium text-ink underline hover:text-cola",
											children: [src.label, " ↗"]
										}, src.url))]
									})
								]
							})]
						}, chapter.offerId);
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-6 border-l-2 border-sprite bg-white p-4 text-xs leading-relaxed text-ink-muted",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
						className: "font-semibold text-ink",
						children: "Ważne dla czytelnika:"
					}), " Pożyczka nie jest dodatkowym dochodem. Zanim złożysz wniosek, upewnij się, że po opłaceniu codziennych kosztów życia pozostaje bezpieczna nadwyżka na terminową spłatę zobowiązania."]
				})
			]
		})
	});
}
// src/pages/TermsPage.tsx
function TermsPage({ onNavigate }) {
	const handleBack = (e) => {
		e.preventDefault();
		onNavigate("/");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("article", {
		className: "bg-white py-12 md:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("a", {
					href: "/",
					onClick: handleBack,
					title: "Wróć na stronę główną zestawienia",
					className: "text-xs font-bold text-cola hover:underline",
					children: "← Powrót do zestawienia"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
					className: "mt-4 border-b border-ink pb-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl",
						children: "Regulamin serwisu"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-2 text-sm text-ink-muted",
						children: [
							"Obowiązuje od: ",
							SITE_CONFIG.effectiveDate,
							" · Ostatnia aktualizacja: ",
							SITE_CONFIG.lastUpdated
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-8 space-y-8 text-sm leading-relaxed text-ink",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "1. Postanowienia ogólne"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mt-2 text-ink-muted",
							children: [
								"Niniejszy regulamin określa zasady korzystania z serwisu internetowego",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "font-semibold text-ink",
									children: SITE_CONFIG.brandName
								}),
								" ",
								"działającego pod adresem",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono text-xs text-ink",
									children: SITE_CONFIG.domain
								}),
								". Właścicielem i operatorem serwisu jest",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "bg-paper px-1 font-medium text-ink",
									children: SITE_CONFIG.owner.legalName
								}),
								", adres: ",
								SITE_CONFIG.owner.street,
								", ",
								SITE_CONFIG.owner.city,
								", e-mail:",
								" ",
								SITE_CONFIG.owner.email,
								"."
							]
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-xl font-bold text-ink",
								children: "2. Charakter serwisu i produkty prezentowane w zestawieniu"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-2 text-ink-muted",
								children: [
									"Serwis prezentuje zestawienie informacyjne dotyczące",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "font-semibold text-ink",
										children: "pozabankowych pożyczek krótkoterminowych (tzw. chwilówek)"
									}),
									" ",
									"udzielanych przez zewnętrzne instytucje pożyczkowe. W zestawieniu omawiane są podstawowe parametry tych produktów, takie jak orientacyjna kwota pierwszej i kolejnej pożyczki, okres spłaty, przykładowe RRSO, minimalny wiek wnioskodawcy, dostępność wypłat w weekendy oraz stosowane metody weryfikacji tożsamości."
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-2 text-ink-muted",
								children: "Administrator serwisu nie jest bankiem, instytucją pożyczkową, pośrednikiem kredytowym ani doradcą finansowym. Nie zawiera umów pożyczek, nie przyjmuje wniosków kredytowych i nie dokonuje oceny zdolności kredytowej użytkowników. Wszelkie treści mają charakter wyłącznie informacyjny i nie stanowią oferty handlowej w rozumieniu Kodeksu cywilnego ani indywidualnej rekomendacji."
							})
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-xl font-bold text-ink",
								children: "3. Linki partnerskie (sponsored) i przekierowania zewnętrzne"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-2 text-ink-muted",
								children: [
									"Przy pozycjach prezentowanych w rankingu znajdują się przyciski \"Strona pożyczki\" prowadzące do zewnętrznych witryn pożyczkodawców lub partnerów afiliacyjnych. Linki te mogą być linkami partnerskimi oznaczonymi atrybutem",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("code", {
										className: "font-mono text-xs text-ink",
										children: "rel=\"sponsored nofollow\""
									}),
									". Przejście przez taki link nie wiąże się z dodatkowymi opłatami po stronie użytkownika, lecz może skutkować otrzymaniem wynagrodzenia prowizyjnego przez administratora serwisu."
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-2 text-ink-muted",
								children: "Kolejność pozycji w zestawieniu nie stanowi rekomendacji. Przed zawarciem umowy pożyczki krótkoterminowej użytkownik zobowiązany jest samodzielnie zapoznać się z aktualnymi warunkami, tabelą opłat, Formularzem Informacyjnym i regulaminem danego pożyczkodawcy."
							})
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-xl font-bold text-ink",
								children: "4. Odpowiedzialność i aktualność danych"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-2 text-ink-muted",
								children: "Administrator dokłada starań, aby prezentowane parametry pożyczek pozabankowych 0% oraz przykłady z oficjalnych regulaminów były rzetelne i przejrzyste. Z uwagi na zmiany ofert instytucji pożyczkowych dane wyświetlane w serwisie (stan na 25.12.2026) mają charakter informacyjny i mogą ulec zmianie - w szczególności dla promocji z określoną datą końcową (np. Rodzinne Pożyczki - I Edycja do 31.12.2026)."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-2 text-ink-muted",
								children: "Administrator nie ponosi odpowiedzialności za decyzje finansowe podjęte przez użytkownika, treść zewnętrznych stron internetowych ani wykonanie umów zawartych z podmiotami trzecimi."
							})
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "5. Reklamacje i zgłaszanie błędów w danych"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mt-2 text-ink-muted",
							children: [
								"Uwagi dotyczące działania serwisu, nieaktualnych parametrów produktów lub reklamacje związane z funkcjonowaniem witryny można kierować na adres e-mail:",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "bg-paper px-1 font-medium text-ink",
									children: SITE_CONFIG.owner.email
								}),
								". Zgłoszenia rozpatrywane są w terminie do 14 dni od daty ich otrzymania. Reklamacje dotyczące samej umowy pożyczki należy składać bezpośrednio do instytucji pożyczkowej będącej stroną umowy."
							]
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "6. Prawa autorskie i postanowienia końcowe"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-ink-muted",
							children: "Układ strony, teksty informacyjne, odpowiedzi FAQ oraz elementy graficzne (z wyłączeniem znaków towarowych podmiotów trzecich użytych w celach identyfikacyjnych i informacyjnych) podlegają ochronie prawnej. Administrator zastrzega prawo do zmiany niniejszego regulaminu wraz z aktualizacją daty obowiązywania w nagłówku dokumentu."
						})] })
					]
				})
			]
		})
	});
}
// src/pages/PrivacyPage.tsx
function PrivacyPage({ onNavigate }) {
	const handleBack = (e) => {
		e.preventDefault();
		onNavigate("/");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("article", {
		className: "bg-white py-12 md:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("a", {
					href: "/",
					onClick: handleBack,
					title: "Wróć na stronę główną zestawienia",
					className: "text-xs font-bold text-cola hover:underline",
					children: "← Powrót do zestawienia"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
					className: "mt-4 border-b border-ink pb-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl",
						children: "Polityka prywatności"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-2 text-sm text-ink-muted",
						children: ["Informacje wymagane przepisami RODO · Ostatnia aktualizacja: ", SITE_CONFIG.lastUpdated]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-8 space-y-8 text-sm leading-relaxed text-ink",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "1. Zakres i zasady ogólne"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mt-2 text-ink-muted",
							children: [
								"Niniejsza polityka prywatności opisuje zasady przetwarzania danych osobowych użytkowników serwisu ",
								SITE_CONFIG.brandName,
								" zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) oraz ustawą o ochronie danych osobowych. Serwis działa w modelu minimalizacji danych - nie wymaga zakładania konta, logowania ani podawania danych finansowych."
							]
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "2. Cele i podstawy prawne przetwarzania danych"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
							className: "mt-2 list-disc space-y-2 pl-5 text-ink-muted",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "font-semibold text-ink",
										children: "Korespondencja z użytkownikiem:"
									}),
									" ",
									"dane przekazane dobrowolnie w wiadomości e-mail lub formularzu kontaktowym przetwarzane są w celu udzielenia odpowiedzi i obsługi zgłoszenia (podstawa: art. 6 ust. 1 lit. f RODO - prawnie uzasadniony interes administratora)."
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "font-semibold text-ink",
										children: "Bezpieczeństwo techniczne i logi serwera:"
									}),
									" ",
									"standardowe dane techniczne połączenia (np. adres IP, czas żądania, nagłówek przeglądarki) mogą być zapisywane wyłącznie przez dostawcę hostingu w celach zabezpieczenia przed nadużyciami i diagnostyki błędów (podstawa: art. 6 ust. 1 lit. f RODO)."
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "font-semibold text-ink",
										children: "Obowiązki prawne:"
									}),
									" ",
									"ewentualne przetwarzanie związane z realizacją żądań organów publicznych lub obsługą reklamacji (podstawa: art. 6 ust. 1 lit. c RODO)."
								] })
							]
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "3. Odbiorcy danych i linki do zewnętrznych podmiotów"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-ink-muted",
							children: "Dane techniczne serwera mogą być przetwarzane przez podmioty świadczące usługi hostingowe oraz obsługę poczty elektronicznej na podstawie odpowiednich umów powierzenia. Serwis zawiera linki partnerskie (sponsored) prowadzące do zewnętrznych pożyczkodawców. Po opuszczeniu niniejszej witryny przetwarzanie danych osobowych odbywa się wyłącznie na zasadach określonych w politykach prywatności tych podmiotów trzecich."
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "4. Okres przechowywania danych i brak profilowania"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-ink-muted",
							children: "Dane z korespondencji przechowywane są przez czas niezbędny do załatwienia sprawy oraz ewentualnego dochodzenia lub obrony przed roszczeniami, jednak nie dłużej niż przewidują przepisy prawa. Serwis nie prowadzi zautomatyzowanego podejmowania decyzji ani profilowania użytkowników."
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "5. Prawa osoby, której dane dotyczą"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-ink-muted",
							children: "Każdej osobie przysługuje prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie oraz prawo wniesienia skargi do organu nadzorczego - Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa)."
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "6. Bezpieczeństwo danych"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-ink-muted",
							children: "Połączenie z serwisem realizowane jest z użyciem szyfrowanego protokołu HTTPS. Dostęp do skrzynek kontaktowych jest ograniczony wyłącznie do administratora."
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
							id: "administrator-danych",
							"aria-labelledby": "admin-heading",
							className: "border border-ink bg-paper p-6 rounded-[2px]",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									id: "admin-heading",
									className: "font-display text-xl font-bold text-ink",
									children: "7. Dane właściciela / administratora danych osobowych"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-1.5 text-xs text-fanta-dark font-medium",
									children: [
										"Dane administratora do uzupełnienia ręcznego (edycja centralna w pliku",
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsx("code", {
											className: "font-mono",
											children: "src/data/siteConfig.ts"
										}),
										")."
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("dl", {
									className: "mt-4 space-y-2.5 border-t border-line pt-4 text-sm",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "grid gap-1 sm:grid-cols-3",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
												className: "font-semibold text-ink",
												children: "Administrator:"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
												className: "sm:col-span-2 text-ink-muted",
												children: SITE_CONFIG.owner.legalName
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "grid gap-1 sm:grid-cols-3",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
												className: "font-semibold text-ink",
												children: "Adres:"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("dd", {
												className: "sm:col-span-2 text-ink-muted",
												children: [
													SITE_CONFIG.owner.street,
													", ",
													SITE_CONFIG.owner.city,
													", ",
													SITE_CONFIG.owner.country
												]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "grid gap-1 sm:grid-cols-3",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
												className: "font-semibold text-ink",
												children: "NIP / REGON:"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("dd", {
												className: "sm:col-span-2 text-ink-muted",
												children: [
													SITE_CONFIG.owner.nip,
													" · ",
													SITE_CONFIG.owner.regon
												]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "grid gap-1 sm:grid-cols-3",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
												className: "font-semibold text-ink",
												children: "E-mail (RODO):"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
												className: "sm:col-span-2 text-ink-muted",
												children: SITE_CONFIG.owner.privacyEmail
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "grid gap-1 sm:grid-cols-3",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
												className: "font-semibold text-ink",
												children: "Telefon:"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
												className: "sm:col-span-2 text-ink-muted",
												children: SITE_CONFIG.owner.phone
											})]
										})
									]
								})
							]
						})
					]
				})
			]
		})
	});
}
// src/pages/CookiesPage.tsx
function CookiesPage({ onNavigate }) {
	const handleBack = (e) => {
		e.preventDefault();
		onNavigate("/");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("article", {
		className: "bg-white py-12 md:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("a", {
					href: "/",
					onClick: handleBack,
					title: "Wróć na stronę główną zestawienia",
					className: "text-xs font-bold text-cola hover:underline",
					children: "← Powrót do zestawienia"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
					className: "mt-4 border-b border-ink pb-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl",
						children: "Polityka cookies"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-2 text-sm text-ink-muted",
						children: ["Ostatnia aktualizacja: ", SITE_CONFIG.lastUpdated]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-8 space-y-8 text-sm leading-relaxed text-ink",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "border border-sprite/50 bg-paper p-5 rounded-[2px]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-lg font-bold text-ink",
								children: "Baner zgody na pliki cookies nie jest wymagany"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-2 text-ink-muted",
								children: [
									"Serwis ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "font-semibold text-ink",
										children: SITE_CONFIG.brandName
									}),
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "font-semibold text-sprite-dark",
										children: "nie zapisuje analitycznych, reklamowych ani śledzących plików cookies"
									}),
									" ",
									"w przeglądarce użytkownika, nie używa pikseli marketingowych ani narzędzi do profilowania zachowań. Z tego względu wyświetlanie banera zgody na pliki cookies nie jest obecnie wymagane przepisami prawa."
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "1. Jakie dane techniczne są wykorzystywane?"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-ink-muted",
							children: "Filtrowanie oraz sortowanie zestawienia działają wyłącznie w pamięci bieżącej karty przeglądarki i nie zapisują trwałych identyfikatorów użytkownika na urządzeniu końcowym. Do poprawnego działania strony nie są stosowane skrypty śledzące podmiotów trzecich."
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-ink",
							children: "2. Zewnętrzne strony po kliknięciu linku partnerskiego"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mt-2 text-ink-muted",
							children: [
								"Kliknięcie przycisku \"Strona pożyczki\" przenosi użytkownika poza serwis",
								" ",
								SITE_CONFIG.brandName,
								" - do witryny zewnętrznej instytucji pożyczkowej lub sieci afiliacyjnej. Strony docelowe mogą stosować własne pliki cookies i mechanizmy analityczne. Ich zasady opisane są w politykach prywatności oraz cookies tych podmiotów."
							]
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-xl font-bold text-ink",
								children: "3. Zmiany w przyszłości i ustawienia przeglądarki"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-2 text-ink-muted",
								children: "Jeżeli w przyszłości administrator uruchomi narzędzia analityczne lub reklamowe wymagające zapisywania plików cookies innych niż ściśle niezbędne, niniejszy dokument zostanie zaktualizowany, a w serwisie wdrożony zostanie odpowiedni mechanizm wyrażania i wycofywania zgody."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-2 text-ink-muted",
								children: "Niezależnie od powyższego użytkownik może w każdej chwili samodzielnie zarządzać plikami cookies w ustawieniach swojej przeglądarki internetowej (Chrome, Firefox, Safari, Edge)."
							})
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
							className: "border-t border-line pt-6 text-xs text-ink-muted",
							children: [
								"W sprawach dotyczących niniejszej informacji można kontaktować się pod adresem:",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-medium text-ink",
									children: SITE_CONFIG.owner.email
								}),
								"."
							]
						})
					]
				})
			]
		})
	});
}
// src/pages/ContactPage.tsx
var INITIAL_FORM = {
	name: "",
	email: "",
	topic: "nieaktualne-dane",
	message: "",
	accepted: false
};
function ContactPage({ onNavigate }) {
	const [form, setForm] = import_react.useState(INITIAL_FORM);
	const [error, setError] = import_react.useState(null);
	const [submitted, setSubmitted] = import_react.useState(false);
	const handleBack = (e) => {
		e.preventDefault();
		onNavigate("/");
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		setSubmitted(false);
		if (!form.name.trim()) {
			setError("Podaj imię lub nazwę nadawcy.");
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
			setError("Podaj poprawny adres e-mail.");
			return;
		}
		if (form.message.trim().length < 10) {
			setError("Wiadomość powinna zawierać co najmniej 10 znaków.");
			return;
		}
		if (!form.accepted) {
			setError("Zaznacz potwierdzenie zapoznania się z informacją o przetwarzaniu danych.");
			return;
		}
		setError(null);
		setSubmitted(true);
		setForm(INITIAL_FORM);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("article", {
		className: "bg-white py-12 md:py-16",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mx-auto max-w-5xl px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("a", {
					href: "/",
					onClick: handleBack,
					title: "Wróć na stronę główną zestawienia",
					className: "text-xs font-bold text-cola hover:underline",
					children: "← Powrót do zestawienia"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
					className: "mt-4 border-b border-ink pb-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl",
						children: "Kontakt"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-2 max-w-2xl text-sm text-ink-muted",
						children: "Szablon strony kontaktowej w sprawach redakcyjnych, zgłoszeń nieaktualnych danych w zestawieniu oraz uwag dotyczących działania witryny."
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-8 grid gap-8 lg:grid-cols-12",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
						className: "border border-ink bg-paper p-6 lg:col-span-5 rounded-[2px]",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-lg font-bold text-ink",
								children: "Dane kontaktowe właściciela"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-1.5 text-xs font-medium text-fanta-dark",
								children: [
									"Pola do ręcznej podmiany w pliku",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("code", {
										className: "font-mono",
										children: "src/data/siteConfig.ts"
									}),
									"."
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("dl", {
								className: "mt-5 space-y-4 border-t border-line pt-5 text-sm",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
										className: "text-xs font-bold text-ink-muted",
										children: "Podmiot / właściciel"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
										className: "mt-0.5 text-ink",
										children: SITE_CONFIG.owner.legalName
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
										className: "text-xs font-bold text-ink-muted",
										children: "Adres korespondencyjny"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("dd", {
										className: "mt-0.5 text-ink",
										children: [
											SITE_CONFIG.owner.street,
											/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
											SITE_CONFIG.owner.city,
											", ",
											SITE_CONFIG.owner.country
										]
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
										className: "text-xs font-bold text-ink-muted",
										children: "E-mail"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
										className: "mt-0.5 font-mono text-xs text-ink",
										children: SITE_CONFIG.owner.email
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
										className: "text-xs font-bold text-ink-muted",
										children: "Telefon"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
										className: "mt-0.5 text-ink",
										children: SITE_CONFIG.owner.phone
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
										className: "text-xs font-bold text-ink-muted",
										children: "Godziny kontaktu"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("dd", {
										className: "mt-0.5 text-ink",
										children: SITE_CONFIG.owner.contactHours
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", {
										className: "text-xs font-bold text-ink-muted",
										children: "Dane rejestrowe"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("dd", {
										className: "mt-0.5 text-xs text-ink-muted",
										children: [
											"NIP: ",
											SITE_CONFIG.owner.nip,
											/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
											"REGON/KRS: ",
											SITE_CONFIG.owner.regon
										]
									})] })
								]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "border border-line bg-white p-6 lg:col-span-7 rounded-[2px]",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-lg font-bold text-ink",
								children: "Formularz wiadomości (szablon)"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1.5 text-sm text-ink-muted",
								children: "Formularz działa lokalnie jako szablon HTML/React - przed uruchomieniem produkcyjnym podłącz własny endpoint pocztowy lub usługę obsługi formularzy."
							}),
							error && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								role: "alert",
								className: "mt-4 border border-cola bg-[#fff5f5] px-4 py-3 text-sm text-cola-dark rounded-[2px]",
								children: error
							}),
							submitted && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								role: "status",
								className: "mt-4 border border-sprite bg-[#f3faf6] px-4 py-3 text-sm text-sprite-dark rounded-[2px]",
								children: "Walidacja przebiegła poprawnie. To jest szablon statyczny - wiadomość nie została wysłana na serwer (podłącz adres docelowy formularza lub wyślij e-mail ręcznie)."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
								onSubmit: handleSubmit,
								noValidate: true,
								className: "mt-5 space-y-4",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid gap-4 sm:grid-cols-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
											htmlFor: "contact-name",
											className: "block text-xs font-bold text-ink",
											children: "Imię lub nazwa"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
											id: "contact-name",
											type: "text",
											required: true,
											value: form.name,
											onChange: (e) => setForm((prev) => ({
												...prev,
												name: e.target.value
											})),
											placeholder: "Jan Kowalski",
											className: "mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
										})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
											htmlFor: "contact-email",
											className: "block text-xs font-bold text-ink",
											children: "Adres e-mail"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
											id: "contact-email",
											type: "email",
											required: true,
											value: form.email,
											onChange: (e) => setForm((prev) => ({
												...prev,
												email: e.target.value
											})),
											placeholder: "jan@domena.pl",
											className: "mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
										})] })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										htmlFor: "contact-topic",
										className: "block text-xs font-bold text-ink",
										children: "Temat zgłoszenia"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
										id: "contact-topic",
										value: form.topic,
										onChange: (e) => setForm((prev) => ({
											...prev,
											topic: e.target.value
										})),
										className: "mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "nieaktualne-dane",
												children: "Zgłoszenie nieaktualnych danych w rankingu"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "pytanie-ogolne",
												children: "Pytanie ogólne o działanie serwisu"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "rodo",
												children: "Sprawa związana z danymi osobowymi (RODO)"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "wspolpraca",
												children: "Współpraca / korekta wpisu"
											})
										]
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										htmlFor: "contact-message",
										className: "block text-xs font-bold text-ink",
										children: "Treść wiadomości"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
										id: "contact-message",
										rows: 5,
										required: true,
										value: form.message,
										onChange: (e) => setForm((prev) => ({
											...prev,
											message: e.target.value
										})),
										placeholder: "Opisz sprawę lub wskaż pozycję wymagającą aktualizacji...",
										className: "mt-1.5 w-full border border-line bg-white p-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
										className: "flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-ink-muted select-none",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "checkbox",
											checked: form.accepted,
											onChange: (e) => setForm((prev) => ({
												...prev,
												accepted: e.target.checked
											})),
											className: "mt-0.5 h-4 w-4 accent-cola rounded-[2px]"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
											"Zapoznałem/am się z",
											" ",
											/* @__PURE__ */ import_jsx_runtime.jsx("a", {
												href: "/polityka-prywatnosci",
												title: "Otwórz politykę prywatności i informacje RODO",
												onClick: (e) => {
													e.preventDefault();
													onNavigate("/polityka-prywatnosci");
												},
												className: "font-medium text-ink underline hover:text-cola",
												children: "Polityką prywatności"
											}),
											" ",
											"i rozumiem, że serwis nie udziela porad finansowych ani pożyczek."
										] })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "submit",
										className: "inline-flex items-center justify-center bg-cola px-6 py-2.5 text-sm font-bold text-white rounded-[2px] hover:bg-cola-dark transition-colors",
										children: "Sprawdź i wyślij (szablon)"
									})
								]
							})
						]
					})]
				})
			]
		})
	});
}
// src/App.tsx
var ROUTE_TITLES = {
	"/": `Darmowe chwilówki 0% - porównanie 12 ofert | ${SITE_CONFIG.brandName}`,
	"/regulamin": `Regulamin serwisu - ${SITE_CONFIG.brandName}`,
	"/polityka-prywatnosci": `Polityka prywatności (RODO) - ${SITE_CONFIG.brandName}`,
	"/polityka-cookies": `Polityka cookies - ${SITE_CONFIG.brandName}`,
	"/kontakt": `Kontakt - ${SITE_CONFIG.brandName}`
};
function App() {
	const [pathname, setPathname] = import_react.useState(() => typeof window === "undefined" ? "/" : normalizePathname(window.location.pathname));
	const navigate = import_react.useCallback((href) => {
		const [rawPath, rawHash] = href.split("#");
		const nextPath = normalizePathname(rawPath || "/");
		const nextHash = rawHash ? `#${rawHash}` : "";
		const fullUrl = `${nextPath}${nextHash}`;
		window.history.pushState(null, "", fullUrl);
		setPathname(nextPath);
		if (nextHash) requestAnimationFrame(() => {
			const elId = nextHash.slice(1);
			const el = document.getElementById(elId);
			if (el) {
				if (el instanceof HTMLDetailsElement) el.open = true;
				el.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			}
			window.dispatchEvent(new HashChangeEvent("hashchange"));
		});
		else window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}, []);
	import_react.useEffect(() => {
		const onPopState = () => {
			setPathname(normalizePathname(window.location.pathname));
			const faqId = parseFaqHash(window.location.hash);
			if (faqId) requestAnimationFrame(() => {
				const el = document.getElementById(faqId);
				if (el instanceof HTMLDetailsElement) {
					el.open = true;
					el.scrollIntoView({
						behavior: "smooth",
						block: "start"
					});
				}
			});
		};
		window.addEventListener("popstate", onPopState);
		return () => window.removeEventListener("popstate", onPopState);
	}, []);
	import_react.useEffect(() => {
		document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES["/"];
	}, [pathname]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex min-h-screen flex-col bg-white text-ink",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("a", {
				href: "#main-content",
				title: "Pomiń nawigację i przejdź do głównej treści",
				className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white",
				children: "Przejdź do treści głównej"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Header, {
				currentPath: pathname,
				onNavigate: navigate
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					pathname === "/regulamin" && /* @__PURE__ */ import_jsx_runtime.jsx(TermsPage, { onNavigate: navigate }),
					pathname === "/polityka-prywatnosci" && /* @__PURE__ */ import_jsx_runtime.jsx(PrivacyPage, { onNavigate: navigate }),
					pathname === "/polityka-cookies" && /* @__PURE__ */ import_jsx_runtime.jsx(CookiesPage, { onNavigate: navigate }),
					pathname === "/kontakt" && /* @__PURE__ */ import_jsx_runtime.jsx(ContactPage, { onNavigate: navigate }),
					pathname !== "/regulamin" && pathname !== "/polityka-prywatnosci" && pathname !== "/polityka-cookies" && pathname !== "/kontakt" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Hero, {
							offersCount: VERIFIED_OFFERS.length,
							intermediariesCount: INTERMEDIARIES.length,
							excludedCount: EXCLUDED_ENTRIES.length,
							sourcesCount: VERIFIED_SOURCES.length,
							onNavigate: navigate
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(RankingSection, {
							offers: VERIFIED_OFFERS,
							onNavigate: navigate
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(CostComparison, { offers: VERIFIED_OFFERS }),
						/* @__PURE__ */ import_jsx_runtime.jsx(ReferenceSections, {}),
						/* @__PURE__ */ import_jsx_runtime.jsx(FaqSection, {}),
						/* @__PURE__ */ import_jsx_runtime.jsx(BrandFaqSection, {})
					] })
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Footer, { onNavigate: navigate })
		]
	});
}
// src/main.tsx
import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ import_jsx_runtime.jsx(App, {}));
