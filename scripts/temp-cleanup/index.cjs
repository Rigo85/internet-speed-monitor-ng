'use strict';

const {rm, rmSync} = require('node:fs');

// temp@0.9.4 passes literal paths it created, plus the old rimraf retry option.
function options({maxBusyTries}) {
  return {recursive: true, force: true, maxRetries: maxBusyTries};
}

module.exports = (path, opts, callback) => rm(path, options(opts), callback);
module.exports.sync = (path, opts) => rmSync(path, options(opts));
