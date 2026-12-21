class LodScrolJS {
    constructor(options) {
        var _a;
        this.validateOptions(options);
        this.container = options.container || window;
        this.loadMore = options.loadMore;
        this.threshold = (_a = options.threshold) !== null && _a !== void 0 ? _a : 100;
        this.isLoading = false;
        this.onScroll = this.handleScroll.bind(this);
        this.init();
    }
    validateOptions(options) {
        if (typeof options.loadMore !== 'function') {
            throw new Error('loadMore must be a function');
        }
        if (options.container && !(options.container instanceof HTMLElement) && options.container !== window) {
            throw new Error('container must be an instance of HTMLElement or window');
        }
        if (options.threshold !== undefined && typeof options.threshold !== 'number') {
            throw new Error('threshold must be a number');
        }
    }
    init() {
        this.container.addEventListener('scroll', this.onScroll);
    }
    async handleScroll() {
        if (this.isLoading)
            return;
        const { scrollTop, scrollHeight, clientHeight } = this.container === window
            ? document.documentElement
            : this.container;
        if (scrollHeight - scrollTop <= clientHeight + this.threshold) {
            this.isLoading = true;
            try {
                await this.loadMore(this.finishLoading.bind(this));
            }
            catch (error) {
                // Release the lock so that the next scroll can retry.
                this.finishLoading();
                console.error('LodScrolJS: loadMore failed', error);
            }
        }
    }
    finishLoading() {
        this.isLoading = false;
    }
    destroy() {
        this.container.removeEventListener('scroll', this.onScroll);
    }
}
export default LodScrolJS;
