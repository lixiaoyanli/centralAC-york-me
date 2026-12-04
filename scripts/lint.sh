#!/bin/bash

set +x
export NODE_HOME=/var/node-v16.20.2-linux-x64
export PATH=$NODE_HOME/bin:$PATH

TOOL_PATH=`dirname $0`

cd $TOOL_PATH

npm run lint:report:cloud

npm run lint:securityreport:cloud
