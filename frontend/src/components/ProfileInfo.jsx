import { IoLocationOutline } from 'react-icons/io5'
import { RiGitRepositoryFill, RiUserFollowFill, RiUserFollowLine } from 'react-icons/ri';
import { FaXTwitter } from 'react-icons/fa6';
import { TfiThought } from 'react-icons/tfi';
import { FaEye } from 'react-icons/fa';
import { formatMemberSince } from '../utils/functions';
import LikeProfile from './LikeProfile';

const ProfileInfo = ({ userProfile }) => {
  const memberSince = formatMemberSince(userProfile?.created_at);

  return (
    <div className='lg:w-1/3 w-full flex flex-col gap-2 lg:sticky md:top-10'>
      <div className='bg-glass rounded-lg p-4'>
        <div className='flex gap-3 items-center'>
          <a href={userProfile?.html_url} target='_blank' rel='noreferrer'>
            <img src={userProfile?.avatar_url} alt='User avatar' className='w-24 h-24 mb-2 rounded-md' />
          </a>

          {/* View on github */}

          <div className='flex gap-2 items-center flex-col'>
            <LikeProfile userProfile={userProfile} />
            <a
              href={userProfile?.html_url}
              target='_blank'
              rel='noreferrer'
              className='bg-glass flex items-center gap-2 rounded-md p-2 text-xs w-full font-medium 
              cursor-pointer border border-blue-400'
            >
              <FaEye size={16} />
              View on GitHub
            </a>
          </div>
        </div>

        {userProfile?.bio ? (
          <div className='flex items-center gap-2'>
            <TfiThought />
            <p className='text-sm'>{userProfile?.bio.substring(0, 60)}...</p>
          </div>
        ) : null}

        {userProfile?.location ? (
          <div className='flex items-center gap-2'>
            <IoLocationOutline />
            {userProfile.location}
          </div>
        ) : null}

        {userProfile?.twitter_username ? (
          <a 
            href={`https://x.com/${userProfile.twitter_username}`}
            target='_blank'
            rel='noreferrer'
            className='flex items-center gap-2 hover:text-sky-500'
          >
            <FaXTwitter />
            {userProfile?.twitter_username}
          </a>
        ) : null}

        <div className='my-2'>
          <p className='text-gray-600 font-bold text-sm'>Member since</p>
          <p>{memberSince}</p>
        </div>

        {userProfile?.email && (
          <div className='my-2'>
            <p className='text-gray-600 font-bold text-sm'>Email Address</p>
            <p>{userProfile?.email}</p>
          </div>
        )}

        {userProfile?.name && (
          <div className='my-2'>
            <p className='text-gray-600 font-bold text-sm'>Full name</p>
            <p>{userProfile?.name}</p>
          </div>
        )}

        <div className='my-2'>
          <p className='text-gray-600 font-bold text-sm'>Username</p>
          <p>{userProfile?.login}</p>
        </div>
      </div>

      <div className='flex flex-wrap gap-2 mx-4'>
        <div className='flex items-center gap-2 bg-glass rounded-lg p-2 flex-1 min-w-24'>
          <RiUserFollowFill className='w-5 h-5 text-blue-800'/>
          <p className='text-xs'>Followers: {userProfile?.followers}</p>
        </div>
        <div className='flex items-center gap-2 bg-glass rounded-lg p-2 flex-1 min-w-24'>
          <RiUserFollowLine className='w-5 h-5 text-blue-800'/>
          <p className='text-xs'>Following: {userProfile?.following}</p>
        </div>
        <div className='flex items-center gap-2 bg-glass rounded-lg p-2 flex-1 min-w-24'>
          <RiGitRepositoryFill className='w-5 h-5 text-blue-800'/>
          <p className='text-xs'>Public repos: {userProfile?.public_repos}</p>
        </div>
        <div className='flex items-center gap-2 bg-glass rounded-lg p-2 flex-1 min-w-24'>
          <RiGitRepositoryFill className='w-5 h-5 text-blue-800'/>
          <p className='text-xs'>Public gists: {userProfile?.public_gists}</p>
        </div>
      </div>
      
    </div>
  )
}

export default ProfileInfo