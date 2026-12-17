p='android/app/build.gradle'; s=open(p).read()
old="""    buildTypes {
        release {
            minifyEnabled false"""
assert old in s, "template build.gradle berubah"
s=s.replace(old,"""    signingConfigs {
        release {
            storeFile file('release.keystore')
            storePassword 'kitbash123'
            keyAlias 'kitbash'
            keyPassword 'kitbash123'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false""")
open(p,'w').write(s)
