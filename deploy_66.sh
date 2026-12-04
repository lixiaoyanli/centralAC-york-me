##!bin/sh

startTime=`date +%Y%m%d-%H:%M:%S`
startTime_s=`date +%s`

# 重新拉代码
git checkout -- .
git pull

# # 创建原文件副本并删除原文件
# file='src/utils/native/interface.js'
# tmpfile='src/utils/native/interface.local.js'
# cp -avfx $file $tmpfile
# rm -f $file

# # 读取文件时保留空格
# oldifs="$IFS"
# IFS=''
# # 读取文件，并把第一行（mock数据）注释掉
# i=1
# while read line;
# do
#     if [ $i -eq 1 ];
#     then
#         echo "// $line" >> $file
#     else
#         echo "$line" >> $file
#     fi
#     # echo "$line"
#     i=$((i+1))
# done < $tmpfile
# IFS="$oldifs"

# # 删除副本文件
# rm -f $tmpfile

# 打包并读出版本号
oldifs="$IFS"
IFS=$'\n'
versionCode=''
for line in `npm run build`
do
    if [ "${line:1:21}" == 'DONE  Build complete.' ];
    then
        # linux 等路径是 /
        # 截取 ' DONE  Build complete. The dist/' 和 '/' 之间的版本号
        rightText=${line#' DONE  Build complete. The dist/'}
        versionCode=${rightText%%/*}

        # # win 路径是 \
        # # 截取 ' DONE  Build complete. The dist/' 和 '/' 之间的版本号
        # rightText=${line#' DONE  Build complete. The dist\'}
        # versionCode=${rightText%%\\*}
    fi
done
IFS="$oldifs"

if [ "$versionCode" -eq "" ];
then
echo Error
exit 1
fi

# 打包文件并复制到静态资源目录
distPath="dist/$versionCode"
zipName="html-$versionCode.zip"

cd $distPath
zip -r $zipName html
md5=$(md5sum $zipName | cut -d ' ' -f1)
mv -f $zipName /usr/koa-server/webapps/tester
cd ../../

endTime=`date +%Y%m%d-%H:%M:%S`
endTime_s=`date +%s`

sumTime=$[ $endTime_s - $startTime_s ]

echo "$startTime ---> $endTime" "Total:$sumTime seconds"

# 显示md5和
echo md5:
echo $md5
echo download url:
echo http://10.18.208.66:10240/tester/$zipName
